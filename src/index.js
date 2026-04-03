#!/usr/bin/env node

require('dotenv').config();
const { Command } = require('commander');
const program = new Command();

program
  .name('tokensaver')
  .description('A CLI tool for optimizing token usage in multi-turn conversations')
  .version('1.0.0');

program
  .command('chat')
  .description('Start or continue a conversation')
  .argument('<message>', 'Your message to send')
  .option('--conversation <id>', 'Conversation ID to use')
  .option('--window-size <size>', 'Number of recent messages to keep', '3')
  .option('--no-summarize', 'Disable automatic summarization')
  .option('--verbose', 'Print optimization details')
  .option('--dry-run', 'Show context without calling API')
  .action((message, options) => {
    const { chatCommand } = require('./services/chatService');
    chatCommand(message, options);
  });

program
  .command('history')
  .description('View conversation history')
  .option('--conversation <id>', 'Conversation ID to view')
  .action((options) => {
    const { historyCommand } = require('./services/historyService');
    historyCommand(options);
  });

program
  .command('remember')
  .description('Manually add a memory to a conversation')
  .argument('<memory>', 'Memory to add')
  .option('--conversation <id>', 'Conversation ID to add memory to')
  .action((memory, options) => {
    const { rememberCommand } = require('./services/memoryService');
    rememberCommand(memory, options);
  });

program
  .command('export')
  .description('Export conversation history as JSON')
  .option('--conversation <id>', 'Conversation ID to export')
  .action((options) => {
    const { exportCommand } = require('./services/exportService');
    exportCommand(options);
  });

program.parse(process.argv);