import { NotificationCenter } from "@/components/NotificationCenter";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "@tanstack/react-router";
import { ChevronDown, LogOut, Menu, Moon, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";

interface HeaderProps {
  onMenuToggle?: () => void;
  showMenuButton?: boolean;
  isAdmin?: boolean;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors duration-150 hover:scale-110"
      style={{
        transition:
          "color 150ms ease, background 150ms ease, transform 150ms ease",
      }}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-ocid="theme-toggle-btn"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </Button>
  );
}

export function Header({
  onMenuToggle,
  showMenuButton = true,
  isAdmin = false,
}: HeaderProps) {
  const { currentUser, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    signOut();
    router.navigate({ to: "/login" });
  };

  const initials =
    currentUser?.displayName
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "U";

  return (
    <header
      className="h-14 flex items-center px-4 py-3 gap-3 z-20 bg-card border-b shadow-sm transition-smooth"
      style={{
        borderBottomColor: "oklch(var(--primary) / 0.15)",
        backdropFilter: "blur(4px)",
      }}
      data-ocid="app-header"
    >
      {/* Theme toggle — far left */}
      <ThemeToggle />

      {showMenuButton && (
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-smooth"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
          data-ocid="menu-toggle-btn"
        >
          <Menu className="w-5 h-5" />
        </Button>
      )}

      {/* Logo */}
      <div className="flex items-center gap-2 flex-1">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm">
          <span className="text-primary-foreground font-bold text-xs font-display">
            L
          </span>
        </div>
        <span className="font-display font-semibold text-base tracking-tight hidden sm:block text-foreground">
          LifeSync
        </span>
        {isAdmin && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-accent font-semibold ml-1 border border-primary/30">
            Admin
          </span>
        )}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1">
        {!isAdmin && <NotificationCenter />}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-2 text-foreground/80 hover:text-foreground hover:bg-primary/10 transition-smooth"
              data-ocid="user-menu-trigger"
            >
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-primary/20 text-accent text-xs font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium max-w-[120px] truncate">
                {currentUser?.displayName ?? "User"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-48 bg-card border-border shadow-elevated"
          >
            {!isAdmin && (
              <>
                <DropdownMenuItem
                  onClick={() => router.navigate({ to: "/profile" })}
                  className="text-foreground/80 hover:text-foreground focus:text-foreground cursor-pointer"
                  data-ocid="user-menu-profile"
                >
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem
              className="text-destructive hover:text-destructive focus:text-destructive cursor-pointer"
              onClick={handleLogout}
              data-ocid="logout-btn"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
