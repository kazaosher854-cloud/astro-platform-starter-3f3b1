import { FileRecord } from '@/types/file';
import { FileCard } from './FileCard';
import { motion, AnimatePresence } from 'framer-motion';

interface FileGridProps {
  files: FileRecord[];
  onDelete: (id: string) => void;
  onDownload: (url: string, name: string) => void;
}

export function FileGrid({ files, onDelete, onDownload }: FileGridProps) {
  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4 text-center">
        <div className="w-20 h-20 bg-muted/40 rounded-full flex items-center justify-center text-muted-foreground animate-pulse">
          <FileRecordIcon className="w-10 h-10 opacity-30" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">אין קבצים להצגה</h3>
          <p className="text-muted-foreground mt-1 max-w-xs mx-auto">
            גרור קבצים לאזור ההעלאה כדי להתחיל לארגן את התכנים שלך.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence>
        {files.map((file, index) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              duration: 0.3, 
              delay: Math.min(index * 0.05, 0.4),
              ease: "easeOut" 
            }}
          >
            <FileCard 
              file={file} 
              onDelete={onDelete} 
              onDownload={onDownload} 
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function FileRecordIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
