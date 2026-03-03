import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Language, t } from '@/i18n/translations';

type Profile = {
  full_name: string;
  location: string | null;
  preferred_crop: string | null;
  preferred_soil: string | null;
  language: Language;
  theme: string;
};

type AppContextType = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  lang: Language;
  theme: string;
  setLang: (l: Language) => void;
  setTheme: (t: string) => void;
  refreshProfile: () => Promise<void>;
  loading: boolean;
  translate: (key: Parameters<typeof t>[1]) => string;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lang, setLangState] = useState<Language>('en');
  const [theme, setThemeState] = useState('light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        setProfile(null);
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session?.user) {
      refreshProfile();
    }
  }, [session?.user?.id]);

  const refreshProfile = async () => {
    if (!session?.user) return;
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id)
      .single();
    if (data) {
      const p: Profile = {
        full_name: data.full_name,
        location: data.location,
        preferred_crop: data.preferred_crop,
        preferred_soil: data.preferred_soil,
        language: data.language as Language,
        theme: data.theme,
      };
      setProfile(p);
      setLangState(p.language);
      setThemeState(p.theme);
    }
    setLoading(false);
  };

  const setLang = async (l: Language) => {
    setLangState(l);
    if (session?.user) {
      await supabase.from('profiles').update({ language: l }).eq('user_id', session.user.id);
    }
  };

  const setTheme = async (t: string) => {
    setThemeState(t);
    if (session?.user) {
      await supabase.from('profiles').update({ theme: t }).eq('user_id', session.user.id);
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const translate = (key: Parameters<typeof t>[1]) => t(lang, key);

  return (
    <AppContext.Provider value={{
      session, user: session?.user ?? null, profile,
      lang, theme, setLang, setTheme, refreshProfile,
      loading, translate,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
