import { defineConfig } from "allure";

export default defineConfig({
  name: "SauceDemo E2E",
  output: "./allure-report",
  historyPath: "./history.jsonl",
  plugins: {
    awesome: {
      options: { reportName: "SauceDemo E2E", reportLanguage: "en" },
    },
  },
});
