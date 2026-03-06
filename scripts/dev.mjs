import { spawn } from "node:child_process";
import net from "node:net";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { existsSync } from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, "..");
const backendDir = resolve(rootDir, "backend");
const frontendDir = resolve(rootDir, "frontend");

const node = process.execPath;
const backendCli = resolve(backendDir, "node_modules", "nodemon", "bin", "nodemon.js");
const frontendCli = resolve(frontendDir, "node_modules", "vite", "bin", "vite.js");
const preferredBackendPort = Number(process.env.PORT) || 5000;
const preferredFrontendPort = Number(process.env.FRONTEND_PORT) || 5173;
const maxPortAttempts = 20;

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
    tester.once("listening", () => tester.close(() => resolve(true)));
    tester.listen(port);
  });

const findAvailablePort = async (startPort) => {
  for (let port = startPort; port < startPort + maxPortAttempts; port += 1) {
    const available = await isPortAvailable(port);
    if (available) return port;
  }
  throw new Error(
    `No open port found in range ${startPort}-${startPort + maxPortAttempts - 1}`
  );
};

if (!existsSync(backendCli) || !existsSync(frontendCli)) {
  console.error("Dependencies missing. Run `npm install` and `npm run install-all` first.");
  process.exit(1);
}

const backendPort = await findAvailablePort(preferredBackendPort);
const frontendPort = await findAvailablePort(preferredFrontendPort);

if (backendPort !== preferredBackendPort) {
  console.warn(
    `Backend port ${preferredBackendPort} is busy. Using backend port ${backendPort}.`
  );
}
if (frontendPort !== preferredFrontendPort) {
  console.warn(
    `Frontend port ${preferredFrontendPort} is busy. Using frontend port ${frontendPort}.`
  );
}

const backendEnv = {
  ...process.env,
  PORT: String(backendPort),
  CLIENT_URL: `http://localhost:${frontendPort}`
};

const frontendEnv = {
  ...process.env,
  FRONTEND_PORT: String(frontendPort),
  BACKEND_PORT: String(backendPort),
  VITE_API_BASE_URL: "/api",
  VITE_API_TARGET: `http://localhost:${backendPort}`
};

const waitForBackend = (port, timeoutMs = 15000) =>
  new Promise((resolve, reject) => {
    const start = Date.now();

    const attempt = () => {
      const req = http.get(`http://localhost:${port}/api/health`, (res) => {
        res.resume();
        if (res.statusCode && res.statusCode < 500) {
          resolve();
          return;
        }
        retry();
      });

      req.on("error", retry);
      req.setTimeout(1000, () => {
        req.destroy();
        retry();
      });
    };

    const retry = () => {
      if (Date.now() - start >= timeoutMs) {
        reject(new Error(`Backend health check timeout on port ${port}`));
        return;
      }
      setTimeout(attempt, 500);
    };

    attempt();
  });

const backend = spawn(node, [backendCli], {
  cwd: backendDir,
  stdio: "inherit",
  env: backendEnv
});

try {
  await waitForBackend(backendPort);
} catch (error) {
  console.warn(error.message);
  console.warn("Starting frontend even though backend health check did not pass yet.");
}

const frontend = spawn(node, [frontendCli, "--port", String(frontendPort), "--strictPort"], {
  cwd: frontendDir,
  stdio: "inherit",
  env: frontendEnv
});

let shuttingDown = false;
const shutdown = (signal = "SIGTERM") => {
  if (shuttingDown) return;
  shuttingDown = true;
  backend.kill(signal);
  frontend.kill(signal);
};

backend.on("exit", (code) => {
  if (!shuttingDown) {
    shutdown();
    process.exit(code ?? 0);
  }
});

frontend.on("exit", (code) => {
  if (!shuttingDown) {
    shutdown();
    process.exit(code ?? 0);
  }
});

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
