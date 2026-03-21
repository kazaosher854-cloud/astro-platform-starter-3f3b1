import { Search, Bell, Settings, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  return (
    <header className={cn(
      "h-16 border-b bg-card flex items-center justify-between px-8 shadow-sm",
      className
    )}>
      <div className="flex-1 max-w-2xl">
        <div className="relative group">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-smooth" />
          <input 
            type="text" 
            placeholder="חפש קבצים, סקריפטים, מפות..."
            className="w-full h-11 pr-12 pl-4 bg-muted border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-smooth text-right"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 rounded-full hover:bg-secondary text-muted-foreground transition-smooth relative">
          <Bell className="w-5.5 h-5.5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-card" />
        </button>
        <button className="p-2.5 rounded-full hover:bg-secondary text-muted-foreground transition-smooth">
          <Settings className="w-5.5 h-5.5" />
        </button>

        <div className="w-px h-8 bg-border mx-2" />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 p-1 rounded-2xl hover:bg-secondary transition-smooth focus:outline-none">
              <div className="text-right flex flex-col items-end pr-2">
                <span className="text-sm font-bold text-foreground leading-none mb-1">מנהל מערכת</span>
                <span className="text-[10px] text-muted-foreground">Admin</span>
              </div>
              <Avatar className="w-10 h-10 border-2 border-primary/20">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback className="bg-primary/10 text-primary">AD</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl shadow-xl border-border bg-card">
            <DropdownMenuLabel className="text-right">החשבון שלי</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-right flex items-center justify-end gap-2 p-3 rounded-xl">
              פרופיל <User className="w-4 h-4" />
            </DropdownMenuItem>
            <DropdownMenuItem className="text-right flex items-center justify-end gap-2 p-3 rounded-xl">
              הגדרות <Settings className="w-4 h-4" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-right flex items-center justify-end gap-2 p-3 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10">
              התנתק <LogOut className="w-4 h-4" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
