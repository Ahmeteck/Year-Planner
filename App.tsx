import React, { useEffect } from 'react';
import { useStore } from './store';
import { AuthView } from './views/AuthView';
import { YearView } from './views/YearView';
import { QuarterView } from './views/QuarterView';
import { MonthView } from './views/MonthView';
import { WeekView } from './views/WeekView';
import { DayView } from './views/DayView';
import { Layout } from './components/Layout';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const { isAuthenticated, nav, settings } = useStore();

  useEffect(() => {
    // Apply dark mode logic to body
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  if (!isAuthenticated) {
    return <AuthView />;
  }

  const renderView = () => {
    switch (nav.currentLevel) {
      case 'YEAR': return <YearView />;
      case 'QUARTER': return <QuarterView />;
      case 'MONTH': return <MonthView />;
      case 'WEEK': return <WeekView />;
      case 'DAY': return <DayView />;
      default: return <YearView />;
    }
  };

  return (
    <Layout>
       <AnimatePresence mode='wait'>
         <motion.div
           key={nav.currentLevel + (nav.quarter||'') + (nav.month||'') + (nav.week||'') + (nav.day||'')}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.3 }}
           className="h-full"
         >
            {renderView()}
         </motion.div>
       </AnimatePresence>
    </Layout>
  );
};

export default App;