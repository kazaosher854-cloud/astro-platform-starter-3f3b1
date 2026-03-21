import { 
  Folder, 
  Map, 
  Car, 
  Code2, 
  FileCode, 
  ChevronRight,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type Category = {
  id: string;
  name: string;
  icon: React.ElementType;
};

const categories: Category[] = [
  { id: 'all', name: 'כל הקבצים', icon: Folder },
  { id: 'fivem-files', name: 'קבצי פייבאם', icon: FileCode },
  { id: 'fivem-maps', name: 'מפות פייבאם', icon: Map },
  { id: 'fivem-vehicles', name: 'רכבים פייבאם', icon: Car },
  { id: 'israeli-scripts', name: 'סקריפטים ישראלים', icon: Code2 },
  { id: 'american-scripts', name: 'סקריפטים אמריקאיים', icon: Code2 },
];

interface SidebarProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  className?: string;
}

export function Sidebar({ selectedCategory, onSelectCategory, className }: SidebarProps) {
  return (
    <aside className={cn(
      "w-72 bg-card border-l flex flex-col h-full shadow-elegant",
      className
    )}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-primary flex items-center gap-2">
          <span>FiveM Organizer</span>
          <Folder className="w-5 h-5" />
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto py-6">
        <div className="px-4 mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            קטגוריות
          </p>
          <nav className="space-y-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-smooth group",
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "hover:bg-secondary text-foreground/70 hover:text-primary"
                )}
              >
                <div className="flex items-center gap-3">
                  <category.icon className={cn(
                    "w-5 h-5",
                    selectedCategory === category.id ? "text-white" : "text-primary/70"
                  )} />
                  <span className="font-medium">{category.name}</span>
                </div>
                {selectedCategory === category.id && (
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-6 border-t bg-muted/30">
        <button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 flex items-center justify-center gap-2 py-3 rounded-xl transition-smooth font-bold">
          <Plus className="w-5 h-5" />
          <span>קטגוריה חדשה</span>
        </button>
      </div>
    </aside>
  );
}
