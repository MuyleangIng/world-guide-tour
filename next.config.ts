import { existsSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

function loadLocalEnvFiles() {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  for (const filePath of [".env", ".env.local", ".dev.vars"]) {
    if (!existsSync(filePath)) {
      continue;
    }

    const content = readFileSync(filePath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      const separatorIndex = trimmed.indexOf("=");
      if (separatorIndex <= 0) {
        continue;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      const rawValue = trimmed.slice(separatorIndex + 1).trim();
      const value = rawValue.replace(/^(['"])(.*)\1$/, "$2");

      process.env[key] = value;
    }
  }
}

loadLocalEnvFiles();

const nextConfig: NextConfig = {
  typedRoutes: false
};

export default nextConfig;
