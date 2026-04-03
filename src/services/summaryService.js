async function generateSummary(messages) {
  const { OpenAI } = require('openai');
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || require('./configService').getConfig().openai.apiKey
  });
  
  const conversationText = messages.map(msg => `${msg.role}: ${msg.content}`).join('\n');
  
  const prompt = `Summarize the following conversation in one concise sentence (max 30 tokens):\n\n${conversationText}\n\nSummary:`;
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 30,
    temperature: 0.3
  });
  
  return completion.choices[0].message.content.trim();
}

module.exports = {
  generateSummary
};