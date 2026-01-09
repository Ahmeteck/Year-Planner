import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppData, NavigationState, PlanItem, Settings, ViewLevel } from './types';
import { soundManager } from './utils/sound';

interface StoreState {
  isAuthenticated: boolean;
  data: AppData;
  nav: NavigationState;
  settings: Settings;
  
  // Actions
  login: () => void;
  logout: () => void;
  navigate: (updates: Partial<NavigationState>) => void;
  goBack: () => void;
  addItem: (key: string, text: string) => void;
  toggleItem: (key: string, id: string) => void;
  deleteItem: (key: string, id: string) => void;
  toggleSound: () => void;
  importData: (jsonData: string) => boolean;
  resetData: () => void;
}

const INITIAL_NAV: NavigationState = {
  currentLevel: 'YEAR',
  year: 2026,
  quarter: null,
  month: null,
  week: null,
  day: null,
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      data: {},
      nav: INITIAL_NAV,
      settings: {
        darkMode: true, // Default to dark mode as requested for premium feel
        soundEnabled: true,
      },

      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),

      navigate: (updates) => {
        soundManager.play('click');
        set((state) => ({
          nav: { ...state.nav, ...updates }
        }));
      },

      goBack: () => {
        soundManager.play('back');
        set((state) => {
          const current = state.nav.currentLevel;
          let nextNav = { ...state.nav };

          switch (current) {
            case 'DAY':
              nextNav.currentLevel = 'WEEK';
              nextNav.day = null;
              break;
            case 'WEEK':
              nextNav.currentLevel = 'MONTH';
              nextNav.week = null;
              break;
            case 'MONTH':
              nextNav.currentLevel = 'QUARTER';
              nextNav.month = null;
              break;
            case 'QUARTER':
              nextNav.currentLevel = 'YEAR';
              nextNav.quarter = null;
              break;
            default:
              break;
          }
          return { nav: nextNav };
        });
      },

      addItem: (key, text) => {
        soundManager.play('click');
        const newItem: PlanItem = {
          id: Math.random().toString(36).substr(2, 9),
          text,
          completed: false,
          createdAt: Date.now(),
        };

        set((state) => ({
          data: {
            ...state.data,
            [key]: [...(state.data[key] || []), newItem],
          },
        }));
      },

      toggleItem: (key, id) => {
        set((state) => {
          const list = state.data[key] || [];
          const item = list.find(i => i.id === id);
          if (item && !item.completed) {
             soundManager.play('success');
          } else {
             soundManager.play('click');
          }
          
          return {
            data: {
              ...state.data,
              [key]: list.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
              ),
            },
          };
        });
      },

      deleteItem: (key, id) => {
        set((state) => ({
          data: {
            ...state.data,
            [key]: (state.data[key] || []).filter((item) => item.id !== id),
          },
        }));
      },

      toggleSound: () => {
        set((state) => {
          const newEnabled = !state.settings.soundEnabled;
          soundManager.setEnabled(newEnabled);
          return { settings: { ...state.settings, soundEnabled: newEnabled } };
        });
      },

      importData: (jsonStr) => {
        try {
          const parsed = JSON.parse(jsonStr);
          if (parsed && typeof parsed === 'object') {
             set({ data: parsed });
             return true;
          }
        } catch (e) {
          console.error("Import failed", e);
        }
        return false;
      },
      
      resetData: () => set({ data: {} }),
    }),
    {
      name: 'chronos-storage-v1',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
          if (state) {
              soundManager.setEnabled(state.settings.soundEnabled);
          }
      }
    }
  )
);