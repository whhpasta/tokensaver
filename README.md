# TokenSaver

一个专门优化多轮对话场景的 CLI 工具，在保持对话连贯性的前提下显著降低 Token 消耗。

## 🚀 功能特性

- **智能记忆管理**：自动执行滑动窗口、历史总结、关键事实提取
- **多轮对话优化**：将长对话的 Token 消耗降低 50%~80%
- **多后端支持**：支持 OpenAI、Anthropic、DeepSeek、Minimax、Kimi、千问、文心一言、智谱AI 和本地 Ollama
- **会话持久化**：自动保存对话历史和关键记忆
- **Token 节省报告**：实时显示 Token 节省情况
- **开箱即用**：简单的命令行界面，无需复杂配置

## 📦 安装

```bash
# 克隆仓库
git clone https://github.com/yourusername/tokensaver.git
cd tokensaver

# 安装依赖
npm install

# 全局安装（可选）
npm link
```

## ⚙️ 配置

复制 `.env.example` 文件并填入您的 API 密钥：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-3.5-turbo

# Anthropic Configuration
ANTHROPIC_API_KEY=your_anthropic_api_key_here
ANTHROPIC_MODEL=claude-3-sonnet-20240229

# DeepSeek Configuration
DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_MODEL=deepseek-chat

# Minimax Configuration
MINIMAX_API_KEY=your_minimax_api_key_here
MINIMAX_MODEL=abab5-chat

# Ollama Configuration (Local)
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama3
```

## 🎯 使用方法

### 基本对话

```bash
# 启动新对话（自动生成 ID）
tokensaver chat "Hello, how are you?"

# 指定对话 ID
tokensaver chat --conversation myproject "How to fix this bug?"

# 继续同一对话（自动识别最近会话）
tokensaver chat "And what about performance?"
```

### 高级选项

```bash
# 使用滑动窗口大小为 5
tokensaver chat "Hello" --window-size 5

# 禁用自动总结
tokensaver chat "Hello" --no-summarize

# 显示优化细节
tokensaver chat "Hello" --verbose

# 仅显示将发送的上下文，不调用 API
tokensaver chat "Hello" --dry-run
```

### 会话管理

```bash
# 查看对话历史
tokensaver history --conversation myproject

# 查看所有会话
tokensaver history

# 手动添加记忆
tokensaver remember "My name is Alice" --conversation myproject

# 导出对话（JSON）
tokensaver export --conversation myproject > chat.json
```

## 🔧 配置文件

配置文件位于 `~/.tokensaver/config.json`，支持以下选项：

```json
{
  "windowSize": 3,
  "summarize": true,
  "model": "openai",
  "openai": {
    "apiKey": "your_api_key",
    "model": "gpt-3.5-turbo"
  },
  "anthropic": {
    "apiKey": "your_api_key",
    "model": "claude-3-sonnet-20240229"
  },
  "deepseek": {
    "apiKey": "your_api_key",
    "model": "deepseek-chat"
  },
  "minimax": {
    "apiKey": "your_api_key",
    "model": "abab5-chat"
  },
  "ollama": {
    "host": "http://localhost:11434",
    "model": "llama3"
  }
}
```

## 📊 Token 节省原理

1. **滑动窗口**：保留最近 N 轮完整对话（默认 N=3）
2. **智能总结**：超出窗口的对话自动压缩为一句话总结（≤30 token）
3. **事实提取**：自动提取并持久化关键信息（姓名、偏好、数字等）
4. **上下文合并**：将总结 + 事实 + 最近对话合并成紧凑上下文

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🆘 常见问题

### Q: 如何切换默认模型？
A: 在 `~/.tokensaver/config.json` 中设置 `"model": "anthropic"`（或其他模型名称）

### Q: 对话历史保存在哪里？
A: 对话历史保存在 `~/.tokensaver/sessions/` 目录下

### Q: 如何删除某个对话？
A: 删除 `~/.tokensaver/sessions/{conversation_id}.json` 文件

### Q: 支持哪些模型？
A: 支持 OpenAI、Anthropic、DeepSeek、Minimax 和本地 Ollama

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系。