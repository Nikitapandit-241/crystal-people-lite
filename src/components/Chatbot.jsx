
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { sendChatMessage } from '../services/chatService';

import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaRegCommentDots,
} from 'react-icons/fa';

import { HiSparkles } from 'react-icons/hi2';
import './Chatbot.css';

function Chatbot({ reviews = [] }) {
  const { user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const suggestions = [
    'How can I improve my performance?',
    'Summarize my performance reviews.',
    'Give me tips to improve teamwork.',
  ];

  const handleSend = async (text = message) => {
    const userMessage = text.trim();

    if (!userMessage || loading) return;

    const updatedMessages = [
      ...messages,
      { role: 'user', text: userMessage },
    ];

    setMessages(updatedMessages);
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const reply = await sendChatMessage({
        message: userMessage,
        role: user?.role,
        employeeName: user?.employeeName || 'Manager',
        reviews,
        chatHistory: messages.slice(-8),
      });

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: reply },
      ]);
    } catch (err) {
      setError(err.message || 'Unable to get a response.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="crystal-chatbot">

      {/* Floating Button */}
      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open Crystal AI Assistant"
        >
          <FaRobot />
          <span className="chatbot-toggle-dot"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">
                <HiSparkles />
              </div>

              <div>
                <h3>Crystal AI Assistant</h3>
                <p><span></span> Online · Gemini AI</p>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">

            {messages.length === 0 && (
              <div className="chatbot-welcome">
                <div className="chatbot-welcome-icon">
                  <HiSparkles />
                </div>

                <h3>Hello, {user?.employeeName || 'there'}! 👋</h3>

                <p>
                  I'm Crystal AI Assistant. Ask me about
                  performance, feedback and workplace improvement.
                </p>

                <div className="chatbot-suggestions">
                  <span>Try asking</span>

                  {suggestions.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSend(item)}
                      disabled={loading}
                    >
                      <FaRegCommentDots />
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${
                  item.role === 'user' ? 'user-message' : 'ai-message'
                }`}
              >
                {item.role === 'assistant' && (
                  <div className="chat-message-avatar">
                    <FaRobot />
                  </div>
                )}

                <div className="chat-message-bubble">
                  {item.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-message ai-message">
                <div className="chat-message-avatar">
                  <FaRobot />
                </div>

                <div className="chat-message-bubble typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            {error && (
              <div className="chatbot-error">
                {error}
                <button onClick={() => setError('')}>Dismiss</button>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="chatbot-input-area">
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Crystal AI anything..."
              rows={1}
              disabled={loading}
            />

            <button
              className="chatbot-send"
              onClick={() => handleSend()}
              disabled={!message.trim() || loading}
              aria-label="Send message"
            >
              <FaPaperPlane />
            </button>
          </div>

          <div className="chatbot-footer-note">
            <HiSparkles />
            Powered by Gemini AI
          </div>

        </div>
      )}
    </div>
  );
}

export default Chatbot;
