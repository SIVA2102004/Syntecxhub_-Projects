import React from 'react';
import { FiInbox } from 'react-icons/fi';

/**
 * EmptyState Component
 * 
 * A friendly placeholder shown when there are no notes to display.
 * Renders a large inbox icon, a heading, and a configurable message.
 * 
 * @param {string} [message] - Optional custom message. Falls back to a default prompt.
 */
const EmptyState = ({ message }) => {
  return (
    <div className="empty-state animate-fade-in">
      {/* Large decorative icon */}
      <FiInbox className="empty-icon" />

      <h3>No Notes Found</h3>

      <p>
        {message ||
          'Start by creating your first note. Click the form above to get started!'}
      </p>
    </div>
  );
};

export default EmptyState;
