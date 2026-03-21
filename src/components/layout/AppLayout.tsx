import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface AppLayoutProps {
  children: ReactNode;
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  className?: string;
}

export function AppLayout({ children, selectedCategory, onSelectCategory, className }: AppLayoutProps) {
  return (
    <div className={cn(
      "h-screen flex bg-background overflow-hidden font-sans",
      className
    )} dir="rtl">
      {/* Sidebar on the right */}
      <Sidebar 
        selectedCategory={selectedCategory} 
        onSelectCategory={onSelectCategory} 
        className="border-l border-r-0"
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Navbar className="sticky top-0 z-50 bg-background/80 backdrop-blur-md" />
        
        <main className="flex-1 overflow-y-auto p-12 bg-background relative">
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="max-w-7xl mx-auto h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
