import { Link, useLocation } from "@tanstack/react-router";
import { useAuth0 } from "@auth0/auth0-react";
import { LogInIcon, UserIcon, Ticket} from "lucide-react";

import { Button, SidebarTrigger } from "@/components/ui";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { NAV_ITEMS } from "./nav-items";
import { UserMenu } from "./UserMenu";
import { useIsMobile } from "@/hooks/use-mobile";

import Logo from "./Logo";

export function AppNavbar() {
  const { isLoading, isAuthenticated, loginWithRedirect, user } =
    useAuth0();
  const location = useLocation();
  const isAdmin = useIsAdmin();
  const isMobile = useIsMobile();

  return (
    <header className="app-navbar dark:bg-black/30 z-50 shrink-0 border-b px-6 fixed w-full left-0 top-0 bg-white">
      <div className="container mx-auto flex items-center gap-3 h-16">        
        {/* Logo */}
        <Link
          to="/"
          className="truncate font-bold text-xl leading-none flex items-center"
        >
          <Logo horizontal className="h-12" />
        </Link>

        {/* Desktop nav links */}
        <nav className="ml-4 hidden items-center gap-1 md:flex">
          {NAV_ITEMS.filter(item => {
            if (item.authRequired && !isAuthenticated) return false;
            if (item.adminRequired && !isAdmin) return false;
            return true;
          }).map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Button
                key={item.to}
                variant={isActive ? "secondary" : "ghost"}
                className={`p-4 ${isActive ? "text-white bg-brand hover:bg-brand-hover" : ""}`}
                size="sm"
                asChild
              >
                <Link to={item.to}>
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>

        <div className="flex-1" />

        {/* Auth button in navbar (visible on desktop, hidden when sidebar footer shows it on mobile) */}
        <div className="hidden md:block">
          {isLoading ? (
            <Button disabled className="bg-brand">
              <UserIcon className="animate-pulse" />
              <span>Încărcare...</span>
            </Button>
          ) : isAuthenticated && user ? (
            <UserMenu />
          ) : (
            <Button
              className="cursor-pointer bg-brand p-4"
              title="Sign in"
              onClick={() => loginWithRedirect()}
            >
              <LogInIcon />
              <span>Autentificare</span>
            </Button>
          )}
        </div>

        {isMobile && <SidebarTrigger />}
      </div>
    </header>
  );
}