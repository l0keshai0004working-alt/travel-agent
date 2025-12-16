import React from 'react';

const MessageBubble = ({ message, sender, timestamp }) => {
  const formatTime = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const messageText = typeof message === 'string' ? message : String(message || '');

  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <div className="message-text">
          {messageText.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < messageText.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
        {timestamp && <span className="timestamp">{formatTime(timestamp)}</span>}
      </div>
    </div>
  );
};

export default MessageBubble;
