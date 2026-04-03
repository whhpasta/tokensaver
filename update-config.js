const fs = require('fs');
const path = require('path');

const configPath = path.join(process.env.USERPROFILE, '.tokensaver', 'config.json');

const newConfig = {
  "windowSize": 3,
  "summarize": true,
  "model": "minimax",
  "openai": {
    "apiKey": "test_key_for_development",
    "model": "gpt-3.5-turbo"
  },
  "anthropic": {
    "apiKey": "",
    "model": "claude-3-sonnet-20240229"
  },
  "deepseek": {
    "apiKey": "",
    "model": "deepseek-chat"
  },
  "ollama": {
    "host": "http://localhost:11434",
    "model": "llama3"
  },
  "minimax": {
    "apiKey": "",
    "model": "abab5-chat"
  },
  "kimi": {
    "apiKey": "",
    "model": "kimi"
  },
  "qwen": {
    "apiKey": "",
    "model": "qwen-plus"
  },
  "ERNIE": {
    "apiKey": "",
    "model": "ERNIE-Bot-4"
  },
  "zhipu": {
    "apiKey": "",
    "model": "glm-4"
  }
};

fs.writeFileSync(configPath, JSON.stringify(newConfig, null, 2));
console.log('配置文件已更新！');