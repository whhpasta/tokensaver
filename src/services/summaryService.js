async function generateSummary(messages) {
  const config = require('./configService').getConfig();
  const { callOpenAI, callAnthropic, callDeepSeek, callOllama, callMinimax, callKimi, callQwen, callERNIE, callZhipu } = require('./chatService');
  
  const conversationText = messages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
  
  const prompt = `Summarize the following conversation in one concise sentence (max 30 tokens):\n\n${conversationText}\n\nSummary:`;
  
  let response;
  switch (config.model) {
    case 'openai':
      response = await callOpenAI(prompt, config);
      break;
    case 'anthropic':
      response = await callAnthropic(prompt, config);
      break;
    case 'deepseek':
      response = await callDeepSeek(prompt, config);
      break;
    case 'ollama':
      response = await callOllama(prompt, config);
      break;
    case 'minimax':
      response = await callMinimax(prompt, config);
      break;
    case 'kimi':
      response = await callKimi(prompt, config);
      break;
    case 'qwen':
      response = await callQwen(prompt, config);
      break;
    case 'ERNIE':
      response = await callERNIE(prompt, config);
      break;
    case 'zhipu':
      response = await callZhipu(prompt, config);
      break;
    default:
      response = await callOpenAI(prompt, config);
  }
  
  return response.trim();
}

module.exports = {
  generateSummary
};