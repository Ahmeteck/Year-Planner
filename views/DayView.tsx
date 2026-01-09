import React from 'react';
import { useStore } from '../store';
import { GoalInput } from '../components/GoalInput';
import { GoalList } from '../components/GoalList';

export const DayView: React.FC = () => {
  const { nav, data, addItem, toggleItem, deleteItem } = useStore();
  const m = nav.month ?? 0;
  const w = nav.week ?? 1;
  const d = nav.day ?? 0;
  
  const dayNames = [
    'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
  ];
  const dayName = dayNames[d];

  const key = `2026-M${m}-W${w}-D${d}-TASKS`;
  const items = data[key] || [];

  return (
    <div className="space-y-10">
      <section className="space-y-2 border-l-4 border-premium-accent pl-6">
        <h2 className="text-4xl font-serif text-gray-100">{dayName}</h2>
        <p className="text-premium-muted">Deep work mode. Focus on execution.</p>
      </section>

      {/* Tasks */}
      <section className="bg-premium-card/50 p-6 rounded-2xl border border-premium-border">
        <h3 className="text-xl font-serif text-premium-accent mb-6">To-Do List</h3>
        <GoalInput onAdd={(text) => addItem(key, text)} placeholder={`Add a task for ${dayName}...`} />
        <GoalList 
          items={items} 
          onToggle={(id) => toggleItem(key, id)}
          onDelete={(id) => deleteItem(key, id)}
        />
      </section>
    </div>
  );
};