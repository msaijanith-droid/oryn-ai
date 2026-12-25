
import React, { useState } from 'react';
import {
  Send, Plus, Menu, Sparkles, MessageSquare,
  Settings, Paperclip, ChevronDown, Bot, User,
  PanelLeftClose
} from 'lucide-react';

export default function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [sidebar, setSidebar] = useState(true);

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    setMessages(prev => [
      ...prev,
      { role: 'user', text: message }
    ]);
    setMessage('');
  }

  return (
    <div className="app">
      {sidebar && (
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon"><Sparkles /></div>
            <span>ORYN<span className="brand-ai"> AI</span></span>
            <button onClick={() => setSidebar(false)}>
              <PanelLeftClose />
            </button>
          </div>

          <button className="new-chat"
            onClick={() => setMessages([])}>
            <Plus size={18} /> New chat
          </button>

          <div className="side-label">WORKSPACE</div>
          <div className="side-item">
            <MessageSquare size={17} /> Chats
          </div>

          <div className="sidebar-bottom">
            <div className="side-item">
              <Settings size={18} /> Settings
            </div>
            <div className="profile">
              <div className="avatar">O</div>
              <div>
                <strong>ORYN User</strong>
                <small>Personal workspace</small>
              </div>
            </div>
          </div>
        </aside>
      )}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            {!sidebar && (
              <button onClick={() => setSidebar(true)}>
                <Menu />
              </button>
            )}
            <span>ORYN AI</span>
            <span className="version">PREVIEW</span>
          </div>

          <button className="model-button">
            <Sparkles size={15} /> ORYN Assistant
            <ChevronDown size={15} />
          </button>
        </header>

        <section className="conversation">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="hero-icon">
                <Sparkles size={34} />
              </div>
              <div className="eyebrow">
                YOUR INTELLIGENT COMPANION
              </div>
              <h1>
                Think beyond.<br />
                <span>Discover more.</span>
              </h1>
              <p>
                Welcome to ORYN AI. A new space for ideas,
                creativity and intelligent conversations.
              </p>

              <div className="suggestions">
                <button onClick={() =>
                  setMessage('Explain artificial intelligence simply')}>
                  <Sparkles size={17} />
                  <span>Learn something new</span>
                </button>
                <button onClick={() =>
                  setMessage('Help me write a creative story')}>
                  <MessageSquare size={17} />
                  <span>Write something creative</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((item, index) => (
                <div className="message" key={index}>
                  <div className="message-icon">
                    {item.role === 'user' ?
                      <User size={18} /> : <Bot size={18} />}
                  </div>
                  <div className="message-content">
                    <strong>
                      {item.role === 'user' ? 'You' : 'ORYN AI'}
                    </strong>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
              <div className="notice">
                AI responses will be enabled after backend setup.
              </div>
            </div>
          )}
        </section>

        <div className="composer-area">
          <form className="composer" onSubmit={sendMessage}>
            <textarea
              placeholder="Message ORYN AI..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form.requestSubmit();
                }
              }}
              rows="1"
            />
            <div className="composer-tools">
              <button type="button" className="attach">
                <Paperclip size={19} />
              </button>
              <button type="submit" className="send"
                disabled={!message.trim()}>
                <Send size={18} />
              </button>
            </div>
          </form>
          <p className="disclaimer">
            ORYN AI can make mistakes. Verify important information.
          </p>
        </div>
      </main>
    </div>
  );
}
