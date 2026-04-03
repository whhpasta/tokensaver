const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const CONFIG_DIR = path.join(process.env.HOME || process.env.USERPROFILE, '.tokensaver');
const SESSIONS_DIR = path.join(CONFIG_DIR, 'sessions');

function ensureSessionsDir() {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
  if (!fs.existsSync(SESSIONS_DIR)) {
    fs.mkdirSync(SESSIONS_DIR);
  }
}

function generateSessionId() {
  return uuidv4();
}

function getSessionFile(sessionId) {
  return path.join(SESSIONS_DIR, `${sessionId}.json`);
}

function createSession(sessionId = null) {
  ensureSessionsDir();
  const id = sessionId || generateSessionId();
  const session = {
    id: id,
    createdAt: new Date().toISOString(),
    lastUsed: new Date().toISOString(),
    messages: [],
    summary: '',
    facts: []
  };
  fs.writeJSONSync(getSessionFile(id), session, { spaces: 2 });
  return session;
}

function loadSession(sessionId) {
  ensureSessionsDir();
  const sessionFile = getSessionFile(sessionId);
  if (!fs.existsSync(sessionFile)) {
    return createSession(sessionId);
  }
  try {
    const session = fs.readJSONSync(sessionFile);
    return session;
  } catch (error) {
    console.error('Error loading session:', error.message);
    return createSession(sessionId);
  }
}

function saveSession(session) {
  ensureSessionsDir();
  session.lastUsed = new Date().toISOString();
  fs.writeJSONSync(getSessionFile(session.id), session, { spaces: 2 });
}

function getRecentSession() {
  ensureSessionsDir();
  const files = fs.readdirSync(SESSIONS_DIR);
  if (files.length === 0) {
    return null;
  }
  
  let recentSession = null;
  let recentTime = 0;
  
  files.forEach(file => {
    const sessionFile = path.join(SESSIONS_DIR, file);
    try {
      const session = fs.readJSONSync(sessionFile);
      const lastUsed = new Date(session.lastUsed).getTime();
      if (lastUsed > recentTime) {
        recentTime = lastUsed;
        recentSession = session;
      }
    } catch (error) {
      console.error('Error reading session file:', error.message);
    }
  });
  
  return recentSession;
}

function getAllSessions() {
  ensureSessionsDir();
  const files = fs.readdirSync(SESSIONS_DIR);
  const sessions = [];
  
  files.forEach(file => {
    const sessionFile = path.join(SESSIONS_DIR, file);
    try {
      const session = fs.readJSONSync(sessionFile);
      sessions.push(session);
    } catch (error) {
      console.error('Error reading session file:', error.message);
    }
  });
  
  return sessions.sort((a, b) => new Date(b.lastUsed) - new Date(a.lastUsed));
}

module.exports = {
  createSession,
  loadSession,
  saveSession,
  getRecentSession,
  getAllSessions
};