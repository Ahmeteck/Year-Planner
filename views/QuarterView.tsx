import React from 'react';
import { useStore } from '../store';
import { GoalInput } from '../components/GoalInput';
import { GoalList } from '../components/GoalList';
import { motion } from 'framer-motion';

export const QuarterView: React.FC = () => {
  const { nav, data, addItem, toggleItem, deleteItem, navigate } = useStore();
  const q = nav.quarter || 1;
  const key = `2026-Q${q}-GOALS`;
  const items = data[key] || [];

  // Determine months in this quarter
  // Q1: 0,1,2 (Jan, Feb, Mar)
  const startMonth = (q - 1) * 3;
  const months = [startMonth, startMonth + 1, startMonth + 2];

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h2 className="text-3xl font-serif text-gray-100">Quarter {q} Focus</h2>
        <p className="text-premium-muted text-sm">Break down your yearly vision into milestones.</p>
      </section>

      {/* Months */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {months.map((m, idx) => {
            const date = new Date(2026, m, 1);
            const monthName = date.toLocaleString('default', { month: 'long' });
            return (
                <motion.button
                    key={m}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => navigate({ currentLevel: 'MONTH', month: m })}
                    className="bg-premium-card border border-premium-border p-6 rounded-xl hover:bg-premium-border/30 transition-all text-center group"
                >
                    <h4 className="text-lg font-bold text-gray-200 group-hover:text-premium-accent transition-colors">{monthName}</h4>
                    <span className="text-xs text-premium-muted block mt-2">View Weeks →</span>
                </motion.button>
            )
        })}
      </div>

      <div className="h-px bg-premium-border/50" />

      {/* Quarter Goals */}
      <section>
        <h3 className="text-xl font-serif text-premium-accent mb-6">Q{q} Objectives</h3>
        <GoalInput onAdd={(text) => addItem(key, text)} placeholder={`Add a goal for Quarter ${q}...`} />
        <GoalList 
          items={items} 
          onToggle={(id) => toggleItem(key, id)}
          onDelete={(id) => deleteItem(key, id)}
        />
      </section>
    </div>
  );
};