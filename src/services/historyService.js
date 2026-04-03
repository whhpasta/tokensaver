const { loadSession, getRecentSession, getAllSessions } = require('./sessionService');

function historyCommand(options) {
  if (options.conversation) {
    showSessionHistory(options.conversation);
  } else {
    showAllSessions();
  }
}

function showSessionHistory(sessionId) {
  const session = loadSession(sessionId);
  
  console.log(`=== Conversation History: ${session.id} ===`);
  console.log(`Created: ${new Date(session.createdAt).toLocaleString()}`);
  console.log(`Last used: ${new Date(session.lastUsed).toLocaleString()}`);
  
  if (session.summary) {
    console.log(`\nSummary: ${session.summary}`);
  }
  
  if (session.facts.length > 0) {
    console.log(`\nFacts: ${session.facts.join(', ')}`);
  }
  
  console.log('\nMessages:');
  session.messages.forEach((msg, index) => {
    console.log(`${index + 1}. ${msg.role}: ${msg.content}`);
  });
}

function showAllSessions() {
  const sessions = getAllSessions();
  
  if (sessions.length === 0) {
    console.log('No conversations found.');
    return;
  }
  
  console.log('=== All Conversations ===');
  sessions.forEach((session, index) => {
    console.log(`${index + 1}. ${session.id}`);
    console.log(`   Created: ${new Date(session.createdAt).toLocaleString()}`);
    console.log(`   Last used: ${new Date(session.lastUsed).toLocaleString()}`);
    if (session.summary) {
      console.log(`   Summary: ${session.summary}`);
    }
    console.log(`   Messages: ${session.messages.length}`);
    console.log('');
  });
}

module.exports = {
  historyCommand
};