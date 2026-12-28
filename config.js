// Configuração centralizada do JS Master AI
// Carrega variáveis do .env ou Usa defaults

function loadEnv(key, defaultValue) {
  if (typeof process !== 'undefined' && process.env && key in process.env) {
    return process.env[key];
  }
  return defaultValue;
}

function loadEnvInt(key, defaultValue) {
  const val = loadEnv(key, defaultValue);
  const parsed = parseInt(val, 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

// ── CONFIGURAÇÃO ─────────────────────────────────────────────────────────────
const CONFIG = {
  // Servidor
  PORT: loadEnvInt('PORT', 3002),

  // Ollama
  OLLAMA_HOST: loadEnv('OLLAMA_HOST', 'localhost'),
  OLLAMA_PORT: loadEnvInt('OLLAMA_PORT', 11434),
  OLLAMA_MODEL: loadEnv('OLLAMA_MODEL', 'qwen2.5:1.5b'),

  // Execução de código
  EXECUTION_TIMEOUT_MS: loadEnvInt('EXECUTION_TIMEOUT_MS', 15000),
  MAX_CODE_LENGTH: loadEnvInt('MAX_CODE_LENGTH', 10000),

  // Rate Limiting (nova seção)
  RATE_LIMIT_WINDOW_MS: loadEnvInt('RATE_LIMIT_WINDOW_MS', 60000),
  RATE_LIMIT_MAX_REQUESTS: loadEnvInt('RATE_LIMIT_MAX_REQUESTS', 30),

  // Cache de respostas IA
  CACHE_ENABLED: loadEnv('CACHE_ENABLED', 'true').toLowerCase() === 'true',
  CACHE_TTL_MS: loadEnvInt('CACHE_TTL_MS', 3600000),

  // Timeouts
  OLLAMA_TIMEOUT_MS: loadEnvInt('OLLAMA_TIMEOUT_MS', 180000),
  MAX_RETRIES: loadEnvInt('MAX_RETRIES', 3),
  RETRY_DELAY_MS: loadEnvInt('RETRY_DELAY_MS', 500),

  // Logging
  LOG_LEVEL: loadEnv('LOG_LEVEL', 'info'),
};

// Modo de cor no terminal (cores ANSI)
const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

module.exports = { CONFIG, COLORS, loadEnv, loadEnvInt };