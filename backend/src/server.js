import dotenv from "dotenv";
import net from "node:net";

dotenv.config();

const DEFAULT_PORT = Number(process.env.PORT) || 5000;
const MAX_PORT_ATTEMPTS = 20;

const isPortAvailable = (port) =>
  new Promise((resolve, reject) => {
    const tester = net.createServer();
    tester.unref();
    tester.once("error", (error) => {
      if (error.code === "EADDRINUSE") {
        resolve(false);
        return;
      }
      reject(error);
    });
    tester.once("listening", () => {
      tester.close(() => resolve(true));
    });
    tester.listen(port);
  });

const findAvailablePort = async (startPort) => {
  for (let port = startPort; port < startPort + MAX_PORT_ATTEMPTS; port += 1) {
    // If another process owns this port, move to the next one.
    const available = await isPortAvailable(port);
    if (available) return port;
  }

  throw new Error(
    `No free port found in range ${startPort}-${startPort + MAX_PORT_ATTEMPTS - 1}`
  );
};

const start = async () => {
  try {
    // Load modules after dotenv so Stripe and DB configs can read env vars.
    const { default: app } = await import("./app.js");
    const { default: connectDB } = await import("./config/db.js");
    const { default: ensureSampleProducts } = await import("./seed/ensureSampleProducts.js");
    const port = await findAvailablePort(DEFAULT_PORT);

    if (port !== DEFAULT_PORT) {
      console.warn(
        `Port ${DEFAULT_PORT} is in use. Server switched to available port ${port}.`
      );
    }

    const server = app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });

    server.on("error", (error) => {
      console.error("Server failed to start:", error.message);
      process.exit(1);
    });

    // Do not block server startup on database availability.
    const dbConnected = await connectDB();
    if (dbConnected) {
      await ensureSampleProducts();
    } else {
      console.warn("Skipping product seed at startup because MongoDB is not connected yet.");
    }
  } catch (error) {
    console.error("Startup error:", error.message);
    process.exit(1);
  }
};

start();
