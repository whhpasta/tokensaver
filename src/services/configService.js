const fs = require('fs-extra');
const path = require('path');

const CONFIG_DIR = path.join(process.env.HOME || process.env.USERPROFILE, '.tokensaver');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');
const DEFAULT_CONFIG = {
  windowSize: 3,
  summarize: true,
  model: 'openai',
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo'
  },
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY,
    model: process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229'
  },
  deepseek: {
    apiKey: process.env.DEEPSEEK_API_KEY,
    model: process.env.DEEPSEEK_MODEL || 'deepseek-chat'
  },
  ollama: {
    host: process.env.OLLAMA_HOST || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'llama3'
  },
  minimax: {
    apiKey: process.env.MINIMAX_API_KEY,
    model: process.env.MINIMAX_MODEL || 'abab5-chat'
  },
  kimi: {
    apiKey: process.env.KIMI_API_KEY,
    model: process.env.KIMI_MODEL || 'kimi'
  },
  qwen: {
    apiKey: process.env.QWEN_API_KEY,
    model: process.env.QWEN_MODEL || 'qwen-plus'
  },
 ERNIE: {
    apiKey: process.env.ERNIE_API_KEY,
    model: process.env.ERNIE_MODEL || 'ERNIE-Bot-4'
  },
  zhipu: {
    apiKey: process.env.ZHIPU_API_KEY,
    model: process.env.ZHIPU_MODEL || 'glm-4'
  }
};

let config = null;

function ensureConfigDir() {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
}

function loadConfig() {
  ensureConfigDir();
  if (config) return config;
  
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const savedConfig = fs.readJSONSync(CONFIG_FILE);
      config = { 
        ...DEFAULT_CONFIG, 
        ...savedConfig,
        // Ensure environment variables take precedence
        openai: { ...savedConfig.openai, ...DEFAULT_CONFIG.openai },
        anthropic: { ...savedConfig.anthropic, ...DEFAULT_CONFIG.anthropic },
        deepseek: { ...savedConfig.deepseek, ...DEFAULT_CONFIG.deepseek },
        ollama: { ...savedConfig.ollama, ...DEFAULT_CONFIG.ollama },
        minimax: { ...savedConfig.minimax, ...DEFAULT_CONFIG.minimax },
        kimi: { ...savedConfig.kimi, ...DEFAULT_CONFIG.kimi },
        qwen: { ...savedConfig.qwen, ...DEFAULT_CONFIG.qwen },
        ERNIE: { ...savedConfig.ERNIE, ...DEFAULT_CONFIG.ERNIE },
        zhipu: { ...savedConfig.zhipu, ...DEFAULT_CONFIG.zhipu }
      };
    } else {
      config = DEFAULT_CONFIG;
      saveConfig();
    }
  } catch (error) {
    console.error('Error loading config:', error.message);
    config = DEFAULT_CONFIG;
  }
  return config;
}

function saveConfig() {
  ensureConfigDir();
  fs.writeJSONSync(CONFIG_FILE, config, { spaces: 2 });
}

function getConfig() {
  return loadConfig();
}

module.exports = {
  getConfig,
  saveConfig
};