const { createSession, loadSession, saveSession, getRecentSession } = require('./sessionService');
const { getConfig } = require('./configService');
const { generateSummary } = require('./summaryService');
const { extractFacts } = require('./factService');
const { countTokens } = require('../utils/tokenCounter');

async function chatCommand(message, options) {
  const config = getConfig();
  let session = null;
  
  if (options.conversation) {
    session = loadSession(options.conversation);
  } else {
    const recentSession = getRecentSession();
    if (recentSession) {
      session = recentSession;
    } else {
      session = createSession();
    }
  }
  
  const windowSize = parseInt(options.windowSize) || config.windowSize;
  const summarize = options.summarize !== false && config.summarize;
  
  session.messages.push({
    role: 'user',
    content: message,
    timestamp: new Date().toISOString()
  });
  
  if (options.dryRun) {
    console.log('=== DRY RUN: Context to be sent ===');
    console.log(formatContext(session, windowSize, summarize));
    return;
  }
  
  const originalContext = formatOriginalContext(session);
  const optimizedContext = formatContext(session, windowSize, summarize);
  
  const originalTokens = countTokens(originalContext);
  const optimizedTokens = countTokens(optimizedContext);
  const savedTokens = originalTokens - optimizedTokens;
  const savingsPercentage = originalTokens > 0 ? Math.round((savedTokens / originalTokens) * 100) : 0;
  
  if (options.verbose) {
    console.log(`Original tokens: ${originalTokens}`);
    console.log(`Optimized tokens: ${optimizedTokens}`);
    console.log(`Saved: ${savedTokens} tokens (-${savingsPercentage}%)`);
  }
  
  const response = await callAI(optimizedContext, config);
  
  session.messages.push({
    role: 'assistant',
    content: response,
    timestamp: new Date().toISOString()
  });
  
  if (summarize && session.messages.length > windowSize) {
    const messagesToSummarize = session.messages.slice(0, -windowSize);
    session.summary = await generateSummary(messagesToSummarize);
    session.messages = session.messages.slice(-windowSize);
  }
  
  const facts = await extractFacts(message, response);
  if (facts.length > 0) {
    session.facts = [...new Set([...session.facts, ...facts])];
  }
  
  saveSession(session);
  
  console.log(response);
  
  if (!options.verbose && savedTokens > 0) {
    console.log(`[Saved] ${originalTokens} → ${optimizedTokens} tokens (-${savingsPercentage}%)`);
  }
}

function formatOriginalContext(session) {
  let context = '';
  session.messages.forEach(msg => {
    context += `${msg.role}: ${msg.content}\n`;
  });
  return context;
}

function formatContext(session, windowSize, summarize) {
  let context = '';
  
  if (session.summary && summarize) {
    context += `Previous conversation summary: ${session.summary}\n\n`;
  }
  
  if (session.facts.length > 0) {
    context += `Important facts: ${session.facts.join(', ')}\n\n`;
  }
  
  const recentMessages = session.messages.slice(-windowSize);
  recentMessages.forEach(msg => {
    context += `${msg.role}: ${msg.content}\n`;
  });
  
  return context;
}

async function callAI(context, config) {
  const model = config.model || 'openai';
  
  switch (model) {
    case 'anthropic':
      return callAnthropic(context, config);
    case 'deepseek':
      return callDeepSeek(context, config);
    case 'ollama':
      return callOllama(context, config);
    case 'minimax':
      return callMinimax(context, config);
    case 'kimi':
      return callKimi(context, config);
    case 'qwen':
      return callQwen(context, config);
    case 'ERNIE':
      return callERNIE(context, config);
    case 'zhipu':
      return callZhipu(context, config);
    case 'openai':
    default:
      return callOpenAI(context, config);
  }
}

async function callOpenAI(context, config) {
  const { OpenAI } = require('openai');
  const openai = new OpenAI({
    apiKey: config.openai.apiKey
  });
  
  const completion = await openai.chat.completions.create({
    model: config.openai.model,
    messages: [{ role: 'user', content: context }]
  });
  
  return completion.choices[0].message.content;
}

async function callAnthropic(context, config) {
  const { Anthropic } = require('@anthropic-ai/sdk');
  const anthropic = new Anthropic({
    apiKey: config.anthropic.apiKey
  });
  
  const completion = await anthropic.messages.create({
    model: config.anthropic.model,
    max_tokens: 1024,
    messages: [{ role: 'user', content: context }]
  });
  
  return completion.content[0].text;
}

async function callDeepSeek(context, config) {
  const { OpenAI } = require('openai');
  const deepseek = new OpenAI({
    apiKey: config.deepseek.apiKey,
    baseURL: 'https://api.deepseek.com/v1'
  });
  
  const completion = await deepseek.chat.completions.create({
    model: config.deepseek.model,
    messages: [{ role: 'user', content: context }]
  });
  
  return completion.choices[0].message.content;
}

async function callOllama(context, config) {
  const axios = require('axios');
  
  const response = await axios.post(`${config.ollama.host}/api/chat`, {
    model: config.ollama.model,
    messages: [{ role: 'user', content: context }],
    stream: false
  });
  
  return response.data.message.content;
}

async function callMinimax(context, config) {
  const axios = require('axios');
  
  const response = await axios.post('https://api.minimax.chat/v1/chat/completions', {
    model: config.minimax.model,
    messages: [{ role: 'user', content: context }],
    temperature: 0.7,
    max_tokens: 1024,
    stream: false
  }, {
    headers: {
      'Authorization': `Bearer ${config.minimax.apiKey}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (response.data && response.data.choices && response.data.choices.length > 0) {
    let content = response.data.choices[0].message.content;
    // Remove <think>...</think> tags
    content = content.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    // Remove Markdown bold format (**text**)
    content = content.replace(/\*\*(.*?)\*\*/g, '$1');
    return content;
  }
  throw new Error('Invalid response format from Minimax API');
}

async function callKimi(context, config) {
  const axios = require('axios');
  
  const response = await axios.post('https://api.moonshot.cn/v1/chat/completions', {
    model: config.kimi.model,
    messages: [{ role: 'user', content: context }],
    temperature: 0.7,
    max_tokens: 1024
  }, {
    headers: {
      'Authorization': `Bearer ${config.kimi.apiKey}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.data.choices[0].message.content;
}

async function callQwen(context, config) {
  const axios = require('axios');
  
  const response = await axios.post('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
    model: config.qwen.model,
    input: {
      messages: [{ role: 'user', content: context }]
    },
    parameters: {
      temperature: 0.7,
      max_tokens: 1024
    }
  }, {
    headers: {
      'Authorization': `Bearer ${config.qwen.apiKey}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.data.output.text;
}

async function callERNIE(context, config) {
  const axios = require('axios');
  
  const response = await axios.post('https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions', {
    model: config.ERNIE.model,
    messages: [{ role: 'user', content: context }],
    temperature: 0.7,
    max_tokens: 1024
  }, {
    headers: {
      'Content-Type': 'application/json'
    },
    params: {
      access_token: config.ERNIE.apiKey
    }
  });
  
  return response.data.result;
}

async function callZhipu(context, config) {
  const axios = require('axios');
  
  const response = await axios.post('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
    model: config.zhipu.model,
    messages: [{ role: 'user', content: context }],
    temperature: 0.7,
    max_tokens: 1024
  }, {
    headers: {
      'Authorization': `Bearer ${config.zhipu.apiKey}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.data.choices[0].message.content;
}

module.exports = {
  chatCommand,
  callOpenAI,
  callAnthropic,
  callDeepSeek,
  callOllama,
  callMinimax,
  callKimi,
  callQwen,
  callERNIE,
  callZhipu
};