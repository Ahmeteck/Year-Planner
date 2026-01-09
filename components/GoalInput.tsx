import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface GoalInputProps {
  onAdd: (text: string) => void;
  placeholder?: string;
}

export const GoalInput: React.FC<GoalInputProps> = ({ onAdd, placeholder = "Add a new goal..." }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-premium-card border border-premium-border text-gray-200 rounded-lg py-3 px-4 pl-4 pr-12 focus:outline-none focus:border-premium-accent focus:ring-1 focus:ring-premium-accent transition-all duration-300 placeholder-premium-muted/50"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-premium-accent hover:bg-premium-accent/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
      >
        <Plus size={20} />
      </button>
    </form>
  );
};