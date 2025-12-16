import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="typing-indicator" role="status" aria-live="polite" aria-label="Assistant is typing">
      <span />
      <span />
      <span />
    </div>
  );
};

export default TypingIndicator;
