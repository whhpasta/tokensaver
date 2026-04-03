async function extractFacts(userMessage, assistantResponse) {
  const { OpenAI } = require('openai');
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || require('./configService').getConfig().openai.apiKey
  });
  
  const conversationText = `User: ${userMessage}\nAssistant: ${assistantResponse}`;
  
  const prompt = `Extract important facts from the following conversation. Facts should be concise statements about names, preferences, numbers, or other key information. Return only the facts as a comma-separated list:\n\n${conversationText}\n\nFacts:`;
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 100,
    temperature: 0.3
  });
  
  const factsText = completion.choices[0].message.content.trim();
  return factsText.split(',').map(fact => fact.trim()).filter(fact => fact.length > 0);
}

module.exports = {
  extractFacts
};