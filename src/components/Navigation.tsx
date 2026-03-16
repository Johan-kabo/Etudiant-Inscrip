import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Settings, 
  LogOut, 
  FileText, 
  TrendingUp,
  Search,
  Bell,
  User,
  LogIn
} from 'lucide-react';
import { cn } from '../lib/utils';
import { auth, loginWithGoogle, logout } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon: Icon, label, active, onClick }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg group",
      active 
      ? "bg-amber-500 text-white shadow-md" 
      : "text-slate-400 hover:bg-slate-800 hover:text-white"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-white" : "group-hover:text-white")} />
    <span>{label}</span>
  </button>
);

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 border-r border-slate-800">
      <div className="flex items-center gap-2 px-6 py-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">TAAJ Corp</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <SidebarItem 
          icon={LayoutDashboard} 
          label="Tableau de bord" 
          active={activeTab === 'dashboard'} 
          onClick={() => setActiveTab('dashboard')}
        />
        <SidebarItem 
          icon={Users} 
          label="Étudiants" 
          active={activeTab === 'students'} 
          onClick={() => setActiveTab('students')}
        />
        <SidebarItem 
          icon={GraduationCap} 
          label="Programmes" 
          active={activeTab === 'programs'} 
          onClick={() => setActiveTab('programs')}
        />
        <SidebarItem 
          icon={FileText} 
          label="Inscriptions" 
          active={activeTab === 'registrations'} 
          onClick={() => setActiveTab('registrations')}
        />
        <SidebarItem 
          icon={TrendingUp} 
          label="Statistiques" 
          active={activeTab === 'stats'} 
          onClick={() => setActiveTab('stats')}
        />
      </nav>

      <div className="px-4 py-6 border-t border-slate-800">
        <SidebarItem icon={Settings} label="Paramètres" />
        {user ? (
          <SidebarItem icon={LogOut} label="Déconnexion" onClick={logout} />
        ) : (
          <SidebarItem icon={LogIn} label="Connexion" onClick={loginWithGoogle} />
        )}
      </div>
    </aside>
  );
};

export const Header = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  return (
    <header className="flex items-center justify-between h-20 px-8 bg-white border-b border-slate-100">
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Rechercher un étudiant, un cours..." 
          className="w-full py-2.5 pl-10 pr-4 text-sm bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-amber-500/20 transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">{user?.displayName || 'Invité'}</p>
            <p className="text-xs text-slate-400 font-medium">{user ? 'Administrateur' : 'Visiteur'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 overflow-hidden border border-slate-200">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <User className="w-5 h-5" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
