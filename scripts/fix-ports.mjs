import { spawnSync } from "node:child_process";

const ports = [5000, 5001, 5002, 5173, 5174];

if (process.platform !== "win32") {
  console.log("This script is Windows-focused. Nothing to clean on this platform.");
  process.exit(0);
}

const runPowerShell = (script) =>
  spawnSync("powershell", ["-NoProfile", "-Command", script], {
    encoding: "utf8"
  });

const getListeningPids = (port) => {
  const result = runPowerShell(
    `$c = Get-NetTCPConnection -State Listen -LocalPort ${port} -ErrorAction SilentlyContinue; ` +
      `if ($c) { ($c | Select-Object -ExpandProperty OwningProcess -Unique) -join "," }`
  );

  if (result.error) {
    throw result.error;
  }

  return (result.stdout || "")
    .trim()
    .split(",")
    .map((pid) => Number(pid.trim()))
    .filter((pid) => Number.isInteger(pid) && pid > 0);
};

const killPid = (pid) => {
  const result = runPowerShell(`Stop-Process -Id ${pid} -Force -ErrorAction SilentlyContinue`);
  return result.status === 0;
};

try {
  for (const port of ports) {
    const pids = getListeningPids(port);
    if (pids.length === 0) {
      console.log(`Port ${port} already free.`);
      continue;
    }

    for (const pid of pids) {
      const killed = killPid(pid);
      if (killed) {
        console.log(`Stopped PID ${pid} on port ${port}.`);
      } else {
        console.warn(`Could not stop PID ${pid} on port ${port}.`);
      }
    }
  }
} catch (error) {
  console.error("Port cleanup failed:", error.message);
  process.exit(1);
}
