import React, { useState, useEffect } from 'react';
import './App.css';

// Sample DMs across different social media platforms
const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'Zainab Bello',
    handle: '@zainab_creates',
    platform: 'Instagram',
    time: '3m ago',
    tag: 'Collab Offer',
    status: 'Unread',
    text: 'Hey! Love your recent videos. Our skincare brand would love to send you a PR package and discuss a paid reel next month. Are you open to collabs?',
    analysis: 'Brand partnership inquiry • Positive & professional tone',
    drafts: {
      Friendly:
        'Hey Zainab! Thank you so much for the kind words 🙌 I would love to hear more about the campaign and rates. Feel free to share the brief here!',
      Professional:
        'Hello Zainab, thank you for reaching out. I am currently open to brand partnerships for next month. Please send over the campaign details so we can review.',
      Casual:
        'Hey Zainab! Appreciate the love 🙏 Yes, I’m open to collabs next month—drop the details here and let’s look into it!',
    },
  },
  {
    id: 2,
    sender: 'Emeka Tech',
    handle: '+234 809 *** 2214',
    platform: 'WhatsApp',
    time: '14m ago',
    tag: 'Question',
    status: 'Unread',
    text: 'Bro abeg how you take learn React reach this level? Which tutorial you recommend for beginner?',
    analysis: 'Follower asking for mentorship/advice • Casual Nigerian Pidgin',
    drafts: {
      Friendly:
        'Hey Emeka! Consistency really helped me—start with the official React docs and build small projects every week. You’ve got this!',
      Professional:
        'Hi Emeka, thanks for asking! I recommend starting with the official React documentation and building real-world UI projects to solidify your skills.',
      Casual:
        'My guy! Na constant practice o—start with React official docs, then try clone small websites every week. No rush, just dey build!',
    },
  },
  {
    id: 3,
    sender: 'Sarah Jenkins',
    handle: '@sarahj_dev',
    platform: 'X (Twitter)',
    time: '42m ago',
    tag: 'Urgent',
    status: 'Unread',
    text: 'Hi! Saw your portfolio thread. Are you available for a 2-week frontend contract starting Monday?',
    analysis: 'High-priority job/freelance lead • Time-sensitive',
    drafts: {
      Friendly:
        'Hi Sarah! Thanks for reaching out—yes, I have availability starting Monday! Would love to hop on a quick call or chat about the project scope.',
      Professional:
        'Hello Sarah, thank you for considering me. I am available for a two-week contract starting this Monday. Please share the project requirements.',
      Casual:
        'Hey Sarah! Appreciate you reaching out—yes, I’m free starting Monday. Let me know what you’re building and we can get started!',
    },
  },
];

// ==========================================
// 1. AUTHENTICATION COMPONENT (Login / SignUp)
// ==========================================
function AuthPage({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please fill in your email and password.');
      return;
    }
    if (isSignUp && !name.trim()) {
      setError('Please enter your name.');
      return;
    }

    onLogin({
      name: isSignUp ? name : email.split('@')[0],
      email,
    });
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-badge">AI</div>
          <h1>OmniReply</h1>
          <p>All your WhatsApp, Instagram & X DMs answered in one inbox.</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={!isSignUp ? 'tab active' : 'tab'}
            onClick={() => {
              setIsSignUp(false);
              setError('');
            }}
          >
            Log In
          </button>
          <button
            type="button"
            className={isSignUp ? 'tab active' : 'tab'}
            onClick={() => {
              setIsSignUp(true);
              setError('');
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error-box">{error}</div>}

          {isSignUp && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="e.g. David Okafor"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary full-width">
            {isSignUp ? 'Create Account →' : 'Enter Unified Inbox →'}
          </button>

          <button
            type="button"
            className="demo-link"
            onClick={() =>
              onLogin({ name: 'Demo Creator', email: 'demo@omnireply.ai' })
            }
          >
            Skip & Try 1-Click Demo Mode
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 2. MAIN UNIFIED INBOX DASHBOARD
// ==========================================
function InboxDashboard({ user, onLogout }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [selectedId, setSelectedId] = useState(1);
  const [tone, setTone] = useState('Friendly');
  const [replyText, setReplyText] = useState(INITIAL_MESSAGES[0].drafts.Friendly);
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [inboxOpen, setInboxOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);

  const activeMsg = messages.find((m) => m.id === selectedId) || messages[0];

  // Update the reply box whenever the user clicks a different message or tone
  const handleSelectMessage = (msg) => {
    setSelectedId(msg.id);
    setReplyText(msg.drafts[tone]);
  };

  const handleToneChange = (newTone) => {
    setTone(newTone);
    setReplyText(activeMsg.drafts[newTone]);
  };

  const handleSendReply = () => {
    setMessages((prev) =>
      prev.map((m) => (m.id === activeMsg.id ? { ...m, status: 'Replied' } : m))
    );
  };

  const filteredMessages =
    filterPlatform === 'All'
      ? messages
      : messages.filter((m) => m.platform === filterPlatform);

  return (
    <div className={`app-container${inboxOpen ? ' drawer-open' : ''}`}>
      {/* Top Navbar */}
      <header className="topbar">
        <div className="mobile-topbar">
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setInboxOpen(true)}
            aria-label="Open inbox"
            aria-expanded={inboxOpen}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="mobile-brand">
            <div className="logo-badge">AI</div>
            <span className="brand-title">OmniReply</span>
          </div>
          <button type="button" onClick={onLogout} className="mobile-logout">
            Log Out
          </button>
        </div>
        <div className="topbar-left">
          <div className="logo-badge">AI</div>
          <div>
            <span className="brand-title">OmniReply</span>
            <span className="user-subtitle">Welcome, {user.name}</span>
          </div>
        </div>

        {/* Platform Filter Pills */}
        <div className="platform-filters">
          {['All', 'WhatsApp', 'Instagram', 'X (Twitter)'].map((plat) => (
            <button
              key={plat}
              onClick={() => setFilterPlatform(plat)}
              className={filterPlatform === plat ? 'filter-btn active' : 'filter-btn'}
            >
              {plat}
            </button>
          ))}
        </div>

        <button onClick={onLogout} className="btn-logout">
          Log Out
        </button>
      </header>

      <button
        type="button"
        className={`mobile-drawer-backdrop${inboxOpen ? ' is-visible' : ''}`}
        onClick={() => setInboxOpen(false)}
        aria-label="Close inbox"
        tabIndex={inboxOpen ? 0 : -1}
      />

      {/* Main 3-Column Layout */}
      <main className="workspace-grid">
        {/* COLUMN 1: All Social Media DMs */}
        <section className={`panel inbox-panel${inboxOpen ? ' is-open' : ''}`}>
          <div className="panel-header">
            <h2>Unified Inbox ({filteredMessages.length})</h2>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setInboxOpen(false)}
              aria-label="Close inbox"
            >
              ×
            </button>
          </div>

          <div className="mobile-platform-filters" aria-label="Filter messages by platform">
            {['All', 'WhatsApp', 'Instagram', 'X (Twitter)'].map((plat) => (
              <button
                key={plat}
                onClick={() => setFilterPlatform(plat)}
                className={filterPlatform === plat ? 'filter-btn active' : 'filter-btn'}
              >
                {plat}
              </button>
            ))}
          </div>

          <div className="message-list">
            {filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => {
                  handleSelectMessage(msg);
                  setInboxOpen(false);
                }}
                className={
                  msg.id === activeMsg.id ? 'message-card active' : 'message-card'
                }
              >
                <div className="card-top">
                  <strong>{msg.sender}</strong>
                  <span className="time-text">{msg.time}</span>
                </div>
                <p className="preview-text">{msg.text}</p>
                <div className="card-badges">
                  <span className={`platform-badge ${msg.platform.toLowerCase().slice(0, 2)}`}>
                    {msg.platform}
                  </span>
                  <span
                    className={
                      msg.status === 'Replied' ? 'status-badge done' : 'status-badge pending'
                    }
                  >
                    {msg.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COLUMN 2: Active Conversation Thread */}
        <section className="panel conversation-panel">
          <div className="panel-header">
            <h2>{activeMsg.sender}</h2>
            <span className="subtitle">
              {activeMsg.handle} • via {activeMsg.platform}
            </span>
          </div>

          <div className="chat-thread">
            <div className="incoming-bubble">
              <span className="bubble-label">Incoming DM</span>
              <p>{activeMsg.text}</p>
            </div>

            {activeMsg.status === 'Replied' && (
              <div className="outgoing-bubble">
                <span className="bubble-label">Replied</span>
                <p>{replyText}</p>
              </div>
            )}
          </div>

          {activeMsg.status !== 'Replied' && (
            <div className="reply-composer">
              <div className="tone-options">
                {['Friendly', 'Professional', 'Casual'].map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={tone === option ? 'tone-btn active' : 'tone-btn'}
                    onClick={() => handleToneChange(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                aria-label="Reply text"
              />
              <button type="button" className="btn-send" onClick={handleSendReply} aria-label="Send reply">
                Send Reply
              </button>
            </div>
          )}
        </section>

        {/* COLUMN 3: AI Analysis */}
        <section className={`panel insight-panel${insightsOpen ? ' is-open' : ''}`}>
          <div className="panel-header">
            <h2>AI Insight</h2>
            <button
              type="button"
              className="mobile-insight-toggle"
              onClick={() => setInsightsOpen((open) => !open)}
              aria-expanded={insightsOpen}
            >
              {insightsOpen ? 'Hide' : 'Show'}
            </button>
          </div>
          <div className="insight-card">
            <span className="insight-tag">{activeMsg.tag}</span>
            <p>{activeMsg.analysis}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.title = 'OmniReply';
  }, []);

  return user ? (
    <InboxDashboard user={user} onLogout={() => setUser(null)} />
  ) : (
    <AuthPage onLogin={setUser} />
  );
}

export default App;
