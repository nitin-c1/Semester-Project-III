export const logger = {
  info: (msg, ...args) => console.log(`[INFO] ${new Date().toLocaleTimeString()} - ${msg}`, ...args),
  success: (msg, ...args) => console.log(`[SUCCESS] 🚀 ${msg}`, ...args),
  warn: (msg, ...args) => console.warn(`[WARN] ⚠️ ${msg}`, ...args),
  error: (msg, ...args) => console.error(`[ERROR] ❌ ${msg}`, ...args)
};
