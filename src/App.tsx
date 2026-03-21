import { useState, useEffect, useCallback } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { FileGrid } from '@/components/files/FileGrid';
import { UploadZone } from '@/components/files/UploadZone';
import { useAuth } from '@/hooks/useAuth';
import { blink } from '@/blink/client';
import { FileRecord } from '@/types/file';
import { toast } from 'react-hot-toast';
import { Loader2, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const { user, isLoading: isAuthLoading, isAuthenticated, login } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);

  const fetchFiles = useCallback(async () => {
    if (!user) return;
    setIsLoadingFiles(true);
    try {
      const rows = await blink.db.files.list({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
      });
      setFiles(rows as FileRecord[]);
    } catch (error) {
      console.error('Error fetching files:', error);
      toast.error('שגיאה בטעינת הקבצים');
    } finally {
      setIsLoadingFiles(false);
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchFiles();
    }
  }, [isAuthenticated, fetchFiles]);

  const handleDeleteFile = async (id: string) => {
    try {
      await blink.db.files.delete(id);
      setFiles(prev => prev.filter(f => f.id !== id));
      toast.success('הקובץ נמחק בהצלחה');
    } catch (error) {
      console.error('Error deleting file:', error);
      toast.error('שגיאה במחיקת הקובץ');
    }
  };

  const handleDownloadFile = async (url: string, name: string) => {
    window.open(url, '_blank');
  };

  const filteredFiles = files.filter(file => {
    if (selectedCategory === 'all') return true;
    return file.category === selectedCategory;
  });

  if (isAuthLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-background p-8 text-center" dir="rtl">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] opacity-30" />
        </div>

        <div className="max-w-md space-y-8 animate-fade-in">
          <div className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mx-auto mb-6 shadow-glow">
            <Lock className="w-12 h-12" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-foreground mb-3 tracking-tight">FiveM Organizer</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              התחבר עכשיו כדי להתחיל לארגן ולנהל את כל קבצי ה-FiveM שלך במקום אחד בצורה נוחה ומאובטחת.
            </p>
          </div>
          <Button 
            onClick={login}
            size="lg"
            className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl hover:shadow-primary/20 transition-all hover:scale-[1.02]"
          >
            התחברות למערכת
            <ArrowRight className="mr-2 w-5 h-5 rtl:rotate-180" />
          </Button>
          <p className="text-sm text-muted-foreground/60">שמירה מאובטחת • קטגוריות מותאמות • גרירת קבצים</p>
        </div>
      </div>
    );
  }

  return (
    <AppLayout 
      selectedCategory={selectedCategory} 
      onSelectCategory={setSelectedCategory}
    >
      <div className="space-y-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-foreground tracking-tight">הקבצים שלי</h1>
            <p className="text-muted-foreground mt-2 text-lg">נהל את כל המשאבים שלך בצורה חכמה</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 px-6 py-3 rounded-2xl border border-primary/20">
              <span className="text-sm text-primary font-bold">{filteredFiles.length} קבצים</span>
            </div>
          </div>
        </div>

        <UploadZone 
          onUploadComplete={fetchFiles} 
          selectedCategory={selectedCategory}
          userId={user.id}
        />

        {isLoadingFiles ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </div>
        ) : (
          <FileGrid 
            files={filteredFiles} 
            onDelete={handleDeleteFile} 
            onDownload={handleDownloadFile}
          />
        )}
      </div>
    </AppLayout>
  );
}
