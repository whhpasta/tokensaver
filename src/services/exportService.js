const { loadSession, getRecentSession } = require('./sessionService');

function exportCommand(options) {
  let session = null;
  
  if (options.conversation) {
    session = loadSession(options.conversation);
  } else {
    const recentSession = getRecentSession();
    if (recentSession) {
      session = recentSession;
    } else {
      console.error('No active conversation found. Please specify a conversation ID or start a new chat.');
      return;
    }
  }
  
  const exportData = {
    id: session.id,
    createdAt: session.createdAt,
    lastUsed: session.lastUsed,
    summary: session.summary,
    facts: session.facts,
    messages: session.messages
  };
  
  console.log(JSON.stringify(exportData, null, 2));
}

module.exports = {
  exportCommand
};