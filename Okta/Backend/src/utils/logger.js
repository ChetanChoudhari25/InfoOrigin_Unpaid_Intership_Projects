// src/utils/logger.js
const { createLogger, format, transports } = require('winston');

const redact = format((info) => {
  const str = JSON.stringify(info);
  const redacted = str.replace(/(authorization":")([^"]+)"/gi, '$1***redacted***"');
  return JSON.parse(redacted);
});

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: format.combine(
    redact(),
    format.timestamp(),
    format.errors({ stack: true }),
    format.printf(({ level, message, timestamp }) => `${timestamp} ${level}: ${message}`)
  ),
  transports: [new transports.Console()],
});

module.exports = logger;
