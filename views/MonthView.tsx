import React from 'react';
import { useStore } from '../store';
import { GoalInput } from '../components/GoalInput';
import { GoalList } from '../components/GoalList';
import { motion } from 'framer-motion';

export const MonthView: React.FC = () => {
  const { nav, data, addItem, toggleItem, deleteItem, navigate } = useStore();
  const m = nav.month ?? 0;
  const monthName = new Date(2026, m, 1).toLocaleString('default', { month: 'long' });
  const key = `2026-M${m}-GOALS`;
  const items = data[key] || [];

  // Simplified planning model: Fixed 5 weeks for visual symmetry in a planner
  const weeks = [1, 2, 3, 4, 5];

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h2 className="text-3xl font-serif text-gray-100">{monthName}</h2>
        <p className="text-premium-muted text-sm">Monthly execution and tactical planning.</p>
      </section>

      {/* Weeks */}
      <div className="space-y-3">
        {weeks.map((w, idx) => (
            <motion.div
                key={w}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center gap-4"
            >
                <div className="w-16 text-sm text-premium-muted font-mono">Week {w}</div>
                <button 
                    onClick={() => navigate({ currentLevel: 'WEEK', week: w })}
                    className="flex-1 bg-premium-card border border-premium-border p-4 rounded-lg hover:border-premium-accent transition-all flex justify-between items-center group"
                >
                    <span className="text-gray-300 group-hover:text-white">Plan Week {w}</span>
                    <span className="text-premium-accent opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
            </motion.div>
        ))}
      </div>

      <div className="h-px bg-premium-border/50" />

      {/* Month Goals */}
      <section>
        <h3 className="text-xl font-serif text-premium-accent mb-6">{monthName} Targets</h3>
        <GoalInput onAdd={(text) => addItem(key, text)} placeholder={`Add a goal for ${monthName}...`} />
        <GoalList 
          items={items} 
          onToggle={(id) => toggleItem(key, id)}
          onDelete={(id) => deleteItem(key, id)}
        />
      </section>
    </div>
  );
};