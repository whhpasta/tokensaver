async function extractFacts(userMessage, assistantResponse) {
  const config = require('./configService').getConfig();
  const { callOpenAI, callAnthropic, callDeepSeek, callOllama, callMinimax, callKimi, callQwen, callERNIE, callZhipu } = require('./chatService');
  
  const conversationText = `User: ${userMessage}\nAssistant: ${assistantResponse}`;
  
  const prompt = `Extract important facts from the following conversation. Facts should be concise statements about names, preferences, numbers, or other key information. Return only the facts as a comma-separated list:\n\n${conversationText}\n\nFacts:`;
  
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
  
  return response.split(',').map(fact => fact.trim()).filter(fact => fact.length > 0);
}

module.exports = {
  extractFacts
};