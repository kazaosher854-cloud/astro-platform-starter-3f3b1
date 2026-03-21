import { useState, useRef, useCallback } from 'react';
import { Upload, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { blink } from '@/blink/client';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

interface UploadZoneProps {
  onUploadComplete: () => void;
  selectedCategory: string;
  userId: string;
}

export function UploadZone({ onUploadComplete, selectedCategory, userId }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    const fileList = Array.from(files);
    let successCount = 0;

    try {
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const category = selectedCategory === 'all' ? 'general' : selectedCategory;
        const extension = file.name.split('.').pop() || 'file';
        const path = `files/${userId}/${category}/${Date.now()}-${file.name}`;

        try {
          const { publicUrl } = await blink.storage.upload(file, path, {
            onProgress: (p) => {
              if (fileList.length === 1) {
                setUploadProgress(p);
              } else {
                const baseProgress = (i / fileList.length) * 100;
                const currentFileProgress = (p / fileList.length);
                setUploadProgress(Math.floor(baseProgress + currentFileProgress));
              }
            }
          });

          await blink.db.files.create({
            userId,
            name: file.name,
            size: file.size,
            type: file.type || 'application/octet-stream',
            category: category,
            url: publicUrl,
          });

          successCount++;
        } catch (error) {
          console.error(`Error uploading ${file.name}:`, error);
          toast.error(`שגיאה בהעלאת ${file.name}`);
        }
      }

      if (successCount > 0) {
        toast.success(successCount === 1 ? 'הקובץ הועלה בהצלחה!' : `${successCount} קבצים הועלו בהצלחה!`);
        onUploadComplete();
      }
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }, [onUploadComplete, selectedCategory, userId]);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleUpload(e.dataTransfer.files);
  };

  return (
    <div className="mb-12">
      <div 
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative group cursor-pointer border-2 border-dashed rounded-[2.5rem] p-12 transition-smooth flex flex-col items-center justify-center gap-6 overflow-hidden",
          isDragging 
            ? "border-primary bg-primary/5 shadow-glow scale-[1.01]" 
            : "border-border hover:border-primary/40 hover:bg-card hover:shadow-elegant"
        )}
      >
        <input 
          type="file" 
          multiple 
          className="hidden" 
          ref={fileInputRef}
          onChange={(e) => handleUpload(e.target.files)}
        />

        <div className={cn(
          "w-20 h-20 rounded-full flex items-center justify-center transition-smooth",
          isDragging || isUploading ? "bg-primary text-white scale-110" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
        )}>
          {isUploading ? (
            <Loader2 className="w-10 h-10 animate-spin" />
          ) : (
            <Upload className="w-10 h-10" />
          )}
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {isUploading ? "מעלה קבצים..." : "גרור ושחרר קבצים לכאן"}
          </h2>
          <p className="text-muted-foreground text-lg">
            או לחץ לבחירת קבצים מהמחשב
          </p>
        </div>

        <AnimatePresence>
          {isUploading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-x-0 bottom-0 px-8 pb-4"
            >
              <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  className="bg-primary h-full transition-smooth"
                />
              </div>
              <div className="flex justify-between mt-2 text-xs font-bold text-primary">
                <span>{uploadProgress}% הושלם</span>
                <span>העלאה בתהליך</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
