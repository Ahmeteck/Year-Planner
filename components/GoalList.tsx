import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Check, Circle } from 'lucide-react';
import { PlanItem } from '../types';

interface GoalListProps {
  items: PlanItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const GoalList: React.FC<GoalListProps> = ({ items, onToggle, onDelete }) => {
  return (
    <div className="space-y-3 mt-6">
      <AnimatePresence initial={false}>
        {items.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center text-premium-muted py-8 text-sm italic"
          >
            No goals set. Define your vision.
          </motion.div>
        )}
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`
              group flex items-center justify-between p-4 rounded-lg border 
              ${item.completed 
                ? 'bg-premium-accent/5 border-premium-accent/20' 
                : 'bg-premium-card border-premium-border hover:border-premium-accent/50'
              } 
              transition-all duration-300
            `}
          >
            <div 
              onClick={() => onToggle(item.id)}
              className="flex items-center gap-4 flex-1 cursor-pointer"
            >
              <div className={`
                flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                ${item.completed ? 'bg-premium-accent border-premium-accent' : 'border-premium-muted group-hover:border-premium-accent'}
              `}>
                {item.completed && <Check size={14} className="text-black" strokeWidth={3} />}
              </div>
              <span className={`
                text-lg transition-all
                ${item.completed ? 'text-premium-muted line-through decoration-premium-accent/50' : 'text-gray-100'}
              `}>
                {item.text}
              </span>
            </div>
            
            <button
              onClick={() => onDelete(item.id)}
              className="p-2 text-premium-muted opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};