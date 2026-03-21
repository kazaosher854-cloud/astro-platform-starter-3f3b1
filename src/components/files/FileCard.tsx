import { 
  File, 
  Download, 
  Trash2, 
  ExternalLink, 
  MoreVertical,
  Clock,
  HardDrive
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';
import { FileRecord } from '@/types/file';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem 
} from '@/components/ui/dropdown-menu';

interface FileCardProps {
  file: FileRecord;
  onDelete: (id: string) => void;
  onDownload: (url: string, name: string) => void;
}

export function FileCard({ file, onDelete, onDownload }: FileCardProps) {
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="group bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:shadow-lg transition-smooth relative flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
          <File className="w-6 h-6" />
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground transition-smooth">
              <MoreVertical className="w-5 h-5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40 rounded-xl shadow-xl border-border bg-card">
            <DropdownMenuItem 
              onClick={() => onDownload(file.url, file.name)}
              className="text-right flex items-center justify-end gap-2 p-2.5 rounded-lg"
            >
              הורדה <Download className="w-4 h-4" />
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => window.open(file.url, '_blank')}
              className="text-right flex items-center justify-end gap-2 p-2.5 rounded-lg"
            >
              פתח <ExternalLink className="w-4 h-4" />
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onDelete(file.id)}
              className="text-right flex items-center justify-end gap-2 p-2.5 rounded-lg text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              מחיקה <Trash2 className="w-4 h-4" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-1">
        <h3 className="font-bold text-foreground line-clamp-1 mb-1" title={file.name}>
          {file.name}
        </h3>
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
          {file.category}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border/50 text-muted-foreground">
        <div className="flex items-center gap-1.5 text-xs">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatDistanceToNow(new Date(file.created_at), { addSuffix: true, locale: he })}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <HardDrive className="w-3.5 h-3.5" />
          <span>{formatSize(file.size)}</span>
        </div>
      </div>
    </div>
  );
}
