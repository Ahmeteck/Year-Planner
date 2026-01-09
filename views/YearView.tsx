import React from 'react';
import { useStore } from '../store';
import { GoalInput } from '../components/GoalInput';
import { GoalList } from '../components/GoalList';
import { motion } from 'framer-motion';

export const YearView: React.FC = () => {
  const { data, addItem, toggleItem, deleteItem, navigate } = useStore();
  const yearKey = '2026-GOALS';
  
  const items = data[yearKey] || [];
  const quarters = [1, 2, 3, 4];
  
  // Calculate stats
  const total = items.length;
  const completed = items.filter(i => i.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h2 className="text-4xl md:text-6xl font-serif text-gray-100">2026</h2>
        <p className="text-premium-muted max-w-md mx-auto">
          "The future depends on what you do today."
        </p>
        
        {/* Progress Bar */}
        <div className="h-1 w-32 bg-premium-border mx-auto rounded-full overflow-hidden">
            <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-premium-accent"
            />
        </div>
      </section>

      {/* Quarters Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quarters.map((q, idx) => (
          <motion.button
            key={q}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => navigate({ currentLevel: 'QUARTER', quarter: q })}
            className="group relative bg-premium-card border border-premium-border p-6 rounded-xl hover:border-premium-accent transition-all text-left overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity font-serif text-6xl text-premium-accent font-bold">
              Q{q}
            </div>
            <h3 className="text-xl font-semibold text-gray-200 mb-2">Quarter {q}</h3>
            <p className="text-premium-muted text-sm">
              {q === 1 ? 'Jan - Mar' : q === 2 ? 'Apr - Jun' : q === 3 ? 'Jul - Sep' : 'Oct - Dec'}
            </p>
            <div className="mt-4 text-xs text-premium-accent uppercase tracking-wider font-bold group-hover:underline">
                Open Plan →
            </div>
          </motion.button>
        ))}
      </section>

      {/* Yearly Goals */}
      <section className="bg-premium-bg/50 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-serif text-premium-accent">Yearly Vision</h3>
            <span className="text-premium-muted text-sm">{completed}/{total} Completed</span>
        </div>
        
        <GoalInput onAdd={(text) => addItem(yearKey, text)} placeholder="Add a major goal for 2026..." />
        <GoalList 
          items={items} 
          onToggle={(id) => toggleItem(yearKey, id)}
          onDelete={(id) => deleteItem(yearKey, id)}
        />
      </section>
    </div>
  );
};