const { loadSession, saveSession, getRecentSession } = require('./sessionService');

function rememberCommand(memory, options) {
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
  
  session.facts.push(memory);
  session.facts = [...new Set(session.facts)];
  saveSession(session);
  
  console.log(`Memory added to conversation ${session.id}: ${memory}`);
}

module.exports = {
  rememberCommand
};