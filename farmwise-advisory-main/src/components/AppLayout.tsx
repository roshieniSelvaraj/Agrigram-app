import { useApp } from '@/contexts/AppContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Sprout, LayoutDashboard, Settings, LogOut } from 'lucide-react';
import { Link, useLocation, Outlet } from 'react-router-dom';

const AppLayout = () => {
  const { translate, profile } = useApp();
  const location = useLocation();

  const navItems = [
    { to: '/dashboard', label: translate('dashboard'), icon: LayoutDashboard },
    { to: '/settings', label: translate('settings'), icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <header className="border-b border-border bg-card shadow-card sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="gradient-earth rounded-lg p-1.5">
              <Sprout className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-display font-bold text-foreground">
              {translate('appName')}
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to}>
                <Button
                  variant={location.pathname === item.to ? 'default' : 'ghost'}
                  size="sm"
                  className="gap-2"
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              </Link>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => supabase.auth.signOut()}
              className="gap-2 text-destructive hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{translate('logout')}</span>
            </Button>
          </nav>
        </div>
      </header>

      {/* Welcome bar */}
      <div className="gradient-earth">
        <div className="container mx-auto px-4 py-3">
          <p className="text-primary-foreground text-sm font-medium">
            {translate('welcome')}, {profile?.full_name || translate('loading')}! 🌾
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
