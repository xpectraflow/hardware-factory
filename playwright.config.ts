import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3817";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, reducedMotion: "reduce" },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3817",
    url: baseURL,
  },
});
