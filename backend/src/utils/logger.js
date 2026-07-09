'use strict';

const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, colorize, errors } = format;

// ─── Custom Log Format ─────────────────────────────────────────────────────────
const devFormat = combine(
  colorize({ all: true }),
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  errors({ stack: true }),
  printf(({ level, message, timestamp, stack }) => {
    return stack
      ? `${timestamp} [${level}]: ${message}\n${stack}`
      : `${timestamp} [${level}]: ${message}`;
  })
);

// Production: structured JSON for log aggregation tools (Datadog, ELK, etc.)
const prodFormat = combine(
  timestamp(),
  errors({ stack: true }),
  format.json()
);

const logger = createLogger({
  level      : process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  format     : process.env.NODE_ENV === 'production' ? prodFormat : devFormat,
  transports : [
    new transports.Console(),
    // In production, pipe to file and then ship to log aggregator
    ...(process.env.NODE_ENV === 'production'
      ? [
          new transports.File({ filename: 'logs/error.log', level: 'error' }),
          new transports.File({ filename: 'logs/combined.log' }),
        ]
      : []),
  ],
  // Don't crash on unhandled exceptions — log them instead
  exceptionHandlers: [new transports.Console()],
  rejectionHandlers: [new transports.Console()],
});

// Alias for morgan's HTTP-level logging
logger.http = (message) => logger.verbose(message);

module.exports = logger;
