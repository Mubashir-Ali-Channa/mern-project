import mongoose from "mongoose";
import dns from "node:dns";

let retryTimer = null;
let atlasDnsFallbackApplied = false;

const normalizeAtlasUri = (rawUri) => {
  if (!rawUri || typeof rawUri !== "string") return "";
  const trimmed = rawUri.trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("mongodb+srv://")) {
    return /\/ecommerce(\?|$)/.test(trimmed) ? trimmed : `${trimmed.replace(/\/?(\?.*)?$/, "")}/ecommerce`;
  }

  if (!trimmed.startsWith("mongodb://")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname || "";
    const isAtlasHost = hostname.endsWith(".mongodb.net");
    if (!isAtlasHost) {
      return trimmed;
    }

    const dbName = parsed.pathname && parsed.pathname !== "/" ? parsed.pathname.slice(1) : "ecommerce";
    const searchParams = new URLSearchParams(parsed.search);
    if (!searchParams.has("retryWrites")) searchParams.set("retryWrites", "true");
    if (!searchParams.has("w")) searchParams.set("w", "majority");
    searchParams.delete("authSource");

    const authPart =
      parsed.username || parsed.password
        ? `${encodeURIComponent(decodeURIComponent(parsed.username || ""))}:${encodeURIComponent(
            decodeURIComponent(parsed.password || "")
          )}@`
        : "";
    const query = searchParams.toString();
    return `mongodb+srv://${authPart}${hostname}/${dbName}${query ? `?${query}` : ""}`;
  } catch {
    return trimmed;
  }
};

const scheduleReconnect = (connectFn) => {
  if (retryTimer) return;
  retryTimer = setTimeout(async () => {
    retryTimer = null;
    await connectFn();
  }, 7000);
};

const withTimeout = (promise, timeoutMs) =>
  Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("MongoDB connection timeout")), timeoutMs);
    })
  ]);

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!mongoUri) {
    console.error("MongoDB URI missing. Set MONGODB_URI (or MONGO_URI) in backend/.env");
    return false;
  }

  const normalizedUri = normalizeAtlasUri(mongoUri);
  process.env.MONGODB_URI = normalizedUri;
  process.env.MONGO_URI = normalizedUri;

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  try {
    await withTimeout(
      mongoose.connect(normalizedUri, {
        dbName: "ecommerce",
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000
      }),
      12000
    );
    console.log("MongoDB connected");
    return true;
  } catch (error) {
    const isSrvDnsError =
      normalizedUri.startsWith("mongodb+srv://") &&
      typeof error.message === "string" &&
      error.message.includes("querySrv ECONNREFUSED");

    if (isSrvDnsError && !atlasDnsFallbackApplied) {
      atlasDnsFallbackApplied = true;
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      console.warn("Atlas SRV lookup failed on system DNS. Retrying with public DNS servers.");
      return connectDB();
    }

    console.error("MongoDB connection error:", error.message);
    scheduleReconnect(connectDB);
    return false;
  }
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected. Retrying...");
  scheduleReconnect(connectDB);
});

export default connectDB;
