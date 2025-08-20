// Logging Middleware for Backend
// Copied and adapted from logging-middleware

import axios from "axios";

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";
const API_KEY = process.env.LOGGING_API_KEY || process.env.API_KEY;

const ALLOWED_VALUES = {
  stack: ["backend", "frontend"],
  level: ["debug", "info", "warn", "error", "fatal"],
  package: {
    backend: [
      "cache",
      "controller",
      "cron job",
      "db",
      "domain",
      "handler",
      "repository",
      "route",
      "service",
    ],
    frontend: ["api", "component", "hook", "page", "state", "style"],
    both: ["auth", "config", "middleware", "utils"],
  },
};

function validateParams(stack, level, pkg) {
  if (!ALLOWED_VALUES.stack.includes(stack)) return false;
  if (!ALLOWED_VALUES.level.includes(level)) return false;
  const validPackages = [
    ...ALLOWED_VALUES.package.both,
    ...(stack === "backend" ? ALLOWED_VALUES.package.backend : []),
    ...(stack === "frontend" ? ALLOWED_VALUES.package.frontend : []),
  ];
  if (!validPackages.includes(pkg)) return false;
  return true;
}

export async function Log(stack, level, pkg, message) {
  stack = stack.toLowerCase();
  level = level.toLowerCase();
  pkg = pkg.toLowerCase();
  if (!validateParams(stack, level, pkg)) return null;
  const logData = { stack, level, package: pkg, message };
  try {
    const headers = { "Content-Type": "application/json" };
    if (API_KEY) headers["Authorization"] = `Bearer ${API_KEY}`;
    const response = await axios.post(LOG_API_URL, logData, { headers });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.warn("Logging API authentication failed. Please set LOGGING_API_KEY environment variable.");
      console.warn("Log data:", JSON.stringify(logData, null, 2));
      return null;
    }
    console.error("Failed to send log:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    return null;
  }
}
