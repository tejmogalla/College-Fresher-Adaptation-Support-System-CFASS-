import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, MessageSquare, BookOpen, Bell, Search, Settings, LogOut, Headphones, ChevronDown, User, Shield } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [role, setRole] = useState("fresher");
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    setRole(localStorage.getItem("cfass_role") || "fresher");
    
    // Close profile menu when clicking outside
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("cfass_role");
    navigate("/");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: MessageSquare, label: "Chat", path: "/chat" },
    { icon: Headphones, label: "Voice Rooms", path: "/voice" },
    { icon: BookOpen, label: "Resources", path: "/resources" },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Settings className="text-primary-500" size={24} /> Settings
              </h2>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Account Preferences</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <span className="font-medium text-slate-700">Email Notifications</span>
                    <input type="checkbox" defaultChecked className="rounded text-primary-600 w-4 h-4" />
                  </label>
                  <label className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <span className="font-medium text-slate-700">Dark Mode (Beta)</span>
                    <input type="checkbox" className="rounded text-primary-600 w-4 h-4" />
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Privacy</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <span className="font-medium text-slate-700">Show Online Status</span>
                    <input type="checkbox" defaultChecked className="rounded text-primary-600 w-4 h-4" />
                  </label>
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setShowSettings(false)} className="px-5 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-xl transition-colors">Cancel</button>
              <button onClick={() => setShowSettings(false)} className="px-5 py-2 bg-primary-600 text-white font-medium hover:bg-primary-700 rounded-xl shadow-sm transition-colors">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-100">
          <div className="text-2xl font-bold text-primary-600 tracking-tight">CFASS</div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? "bg-primary-50 text-primary-700 font-semibold shadow-sm" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon size={20} className={isActive ? "text-primary-600" : ""} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-100 space-y-2">
          <button onClick={() => setShowSettings(true)} className="flex w-full items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all">
            <Settings size={20} /> Settings
          </button>
          <button onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex-1 flex items-center">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search mentors, resources..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 relative" ref={profileRef}>
            <button className="relative p-2 text-slate-600 hover:bg-slate-50 hover:text-primary-600 rounded-full transition-all">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div 
              className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer group"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                  {role === 'mentor' || role === 'alumni' ? 'Alex Kumar' : 'John Doe'}
                </div>
                <div className="text-xs text-slate-500 capitalize">{role}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-tr from-primary-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold shadow-md group-hover:shadow-lg transition-all transform group-hover:scale-105">
                  {role === 'mentor' || role === 'alumni' ? 'AK' : 'JD'}
                </div>
                <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
              </div>
            </div>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50">
                  <div className="font-bold text-slate-900">{role === 'mentor' || role === 'alumni' ? 'Alex Kumar' : 'John Doe'}</div>
                  <div className="text-xs text-slate-500 truncate">{role === 'mentor' || role === 'alumni' ? 'alex.kumar@cfass.edu' : 'john.doe@cfass.edu'}</div>
                </div>
                <div className="p-2 space-y-1">
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-600 rounded-xl transition-colors">
                    <User size={16} /> My Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-600 rounded-xl transition-colors">
                    <Shield size={16} /> Account Security
                  </button>
                  <button onClick={() => { setShowProfileMenu(false); setShowSettings(true); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary-600 rounded-xl transition-colors">
                    <Settings size={16} /> Preferences
                  </button>
                </div>
                <div className="p-2 border-t border-slate-50">
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
