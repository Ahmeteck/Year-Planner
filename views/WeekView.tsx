import React from 'react';
import { useStore } from '../store';
import { GoalInput } from '../components/GoalInput';
import { GoalList } from '../components/GoalList';
import { motion } from 'framer-motion';

export const WeekView: React.FC = () => {
  const { nav, data, addItem, toggleItem, deleteItem, navigate } = useStore();
  const m = nav.month ?? 0;
  const w = nav.week ?? 1;
  const key = `2026-M${m}-W${w}-GOALS`;
  const items = data[key] || [];

  const days = [
    'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
  ];

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h2 className="text-3xl font-serif text-gray-100">Week {w}</h2>
        <p className="text-premium-muted text-sm">Weekly sprint planning.</p>
      </section>

      {/* Days Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {days.map((d, idx) => (
            <motion.button
                key={d}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate({ currentLevel: 'DAY', day: idx })} 
                // idx used as ID for simplicity in this rigid structure
                className="bg-premium-card border border-premium-border p-4 rounded-lg hover:bg-premium-accent/10 hover:border-premium-accent transition-all text-left"
            >
                <span className="block text-xs text-premium-muted uppercase tracking-wider mb-1">Day</span>
                <span className="block font-serif text-lg text-gray-200">{d}</span>
            </motion.button>
        ))}
      </div>

      <div className="h-px bg-premium-border/50" />

      {/* Week Goals */}
      <section>
        <h3 className="text-xl font-serif text-premium-accent mb-6">Weekly Objectives</h3>
        <GoalInput onAdd={(text) => addItem(key, text)} placeholder={`What must happen this week?`} />
        <GoalList 
          items={items} 
          onToggle={(id) => toggleItem(key, id)}
          onDelete={(id) => deleteItem(key, id)}
        />
      </section>
    </div>
  );
};