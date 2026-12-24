import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";


interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string, metadata?: Record<string, string>) => Promise<{ error: Error | null; needsConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<{ userId: string; isAdmin: boolean } | null>(null);

  // Rol sorgusu bitmeden kullanıcı "yüklendi" sayılmaz; yoksa admin bir an yetkisiz görünür.
  const roleKnown = !!user && role?.userId === user.id;
  const loading = !ready || (!!user && !roleKnown);
  const isAdmin = roleKnown && !!role?.isAdmin;

  const checkAdmin = async (userId: string) => {
    let failed = false;
    let admin = false;
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      failed = !!error;
      admin = !!data;
    } catch {
      failed = true;
    }
    // Oturum yenilenirken geçici bir hata, bilinen rolü düşürmesin.
    setRole(prev => failed && prev?.userId === userId ? prev : { userId, isAdmin: admin });
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        setReady(true);

        // Await edilmez: callback içinde beklemek Supabase oturum kilidini tıkar.
        if (session?.user) void checkAdmin(session.user.id);
        else setRole(null);
      }
    );

    // Fallback: if INITIAL_SESSION doesn't fire within 3s, stop loading
    const timeout = setTimeout(() => setReady(true), 3000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  const signUp = async (email: string, password: string, metadata?: Record<string, string>) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
        emailRedirectTo: window.location.origin,
      },
    });
    // E-posta onayı kapalıysa Supabase oturumu hemen açar.
    return { error: error as Error | null, needsConfirmation: !data.session };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user, loading, isAdmin, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
