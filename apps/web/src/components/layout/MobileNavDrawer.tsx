import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  LogOut,
  Menu,
  Moon,
  Pencil,
  Settings,
  Sun,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuthStore } from '@/stores/authStore';
import { useChatStore } from '@/stores/chatStore';
import { useThemeStore } from '@/stores/themeStore';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from './Sidebar';

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const conversations = useChatStore((s) => s.conversations);
  const activeConversationId = useChatStore((s) => s.activeConversationId);
  const setActiveConversation = useChatStore((s) => s.setActiveConversation);
  const fetchConversation = useChatStore((s) => s.fetchConversation);
  const deleteConversation = useChatStore((s) => s.deleteConversation);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const setShowAuthModal = useAuthStore((s) => s.setShowAuthModal);
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const close = () => setOpen(false);

  const handleNewChat = () => {
    setActiveConversation(null);
    navigate('/');
    close();
  };

  const handleConversationClick = (id: string) => {
    setActiveConversation(id);
    navigate(`/chat/${id}`);
    close();
    void fetchConversation(id).catch(() => undefined);
  };

  const handleDeleteConversation = (id: string) => {
    const wasActive = id === activeConversationId;
    void deleteConversation(id).catch(() => undefined);
    if (wasActive) navigate('/');
  };

  const userName = user?.name ?? 'Guest';
  const userInitial = userName.charAt(0).toUpperCase();
  const userEmail = user?.email ?? 'Sign in';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="fixed left-3 top-[calc(env(safe-area-inset-top)+0.75rem)] z-40 h-9 gap-1.5 rounded-full border-border/80 bg-background/90 px-3 text-xs shadow-sm backdrop-blur md:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-4" />
          <span>Menu</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="bottom-0 left-0 top-auto max-h-[88vh] w-full max-w-none translate-x-0 translate-y-0 gap-0 rounded-b-none rounded-t-2xl border-x-0 border-b-0 bg-background p-0 shadow-2xl md:hidden"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Navigation menu</DialogTitle>
        </DialogHeader>

        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-muted-foreground/25" />

        <div className="flex h-14 items-center justify-between border-b border-border/70 px-4">
          <button
            type="button"
            onClick={handleNewChat}
            className="flex items-center gap-2 outline-none"
            aria-label="Mr. Market home"
          >
            <span className="flex size-7 items-center justify-center rounded-md bg-foreground/10">
              <TrendingUp className="size-4 text-foreground" />
            </span>
            <span className="text-sm font-medium text-foreground">Mr. Market</span>
          </button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={close}
            aria-label="Close menu"
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="grid gap-3 px-4 py-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleNewChat}
            className="h-10 justify-start gap-3 rounded-full border-border/80 bg-transparent text-sm"
          >
            <Pencil className="size-4 text-muted-foreground" />
            <span>New chat</span>
          </Button>

          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.label}
                type="button"
                variant="ghost"
                onClick={close}
                className="h-10 justify-start gap-2 rounded-lg bg-accent/40 px-3 text-sm text-muted-foreground hover:text-foreground"
              >
                <item.icon className="size-4" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-col border-t border-border/70">
          <div className="flex h-10 items-center gap-2 px-4 text-sm font-medium text-muted-foreground">
            <Clock className="size-4" />
            <span>History</span>
          </div>
          <ScrollArea className="max-h-[34vh]">
            <div className="px-3 pb-3">
              {conversations.length === 0 ? (
                <p className="rounded-lg bg-accent/30 px-3 py-3 text-sm text-muted-foreground">
                  No history yet
                </p>
              ) : (
                <ul className="grid gap-1">
                  {conversations.map((conv) => {
                    const isActive = conv.id === activeConversationId;
                    return (
                      <li
                        key={conv.id}
                        className={cn(
                          'flex min-h-10 min-w-0 items-center rounded-lg transition-colors',
                          isActive
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => handleConversationClick(conv.id)}
                          className="flex min-h-10 flex-1 items-center truncate px-3 text-left text-sm outline-none"
                        >
                          <span className="truncate">{conv.title}</span>
                        </button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleDeleteConversation(conv.id)}
                          className="mr-1 text-muted-foreground hover:text-accent-red"
                          aria-label={`Delete ${conv.title}`}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="border-t border-border/70 px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3">
          <Button
            type="button"
            variant="outline"
            className="mb-2 h-9 w-full justify-start gap-2 rounded-full border-border/80 bg-transparent px-3 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowUpRight className="size-4" />
            <span>Upgrade plan</span>
            <span className="ml-auto size-1.5 rounded-full bg-teal" aria-hidden />
          </Button>

          <div
            onClick={() => {
              if (!user) setShowAuthModal(true);
              close();
            }}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-1 py-1 transition-colors hover:bg-accent"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal to-accent-blue text-xs font-medium text-background">
              {userInitial}
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-medium text-foreground">{userName}</p>
              {!user && <p className="truncate text-xs text-muted-foreground">{userEmail}</p>}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={(e) => {
                e.stopPropagation();
                navigate('/settings');
                close();
              }}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Settings"
            >
              <Settings className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            {user && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                  close();
                }}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Sign out"
              >
                <LogOut className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
