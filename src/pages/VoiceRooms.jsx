import { useState, useEffect } from "react";
import { Mic, MicOff, Headphones, Hash, Volume2, Users, Ghost, Shield, UserPlus, LogOut, Video } from "lucide-react";

export default function VoiceRooms() {
  const [role, setRole] = useState("fresher");
  const [activeRoom, setActiveRoom] = useState(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);

  useEffect(() => {
    setRole(localStorage.getItem("cfass_role") || "fresher");
  }, []);

  const isMentor = role === "mentor" || role === "alumni";

  const rooms = [
    { id: 1, name: "General Voice", type: "public", active: 12 },
    { id: 2, name: "1st Year Doubts", type: "public", active: 5 },
    { id: 3, name: "Placement Prep", type: "mentorship", active: 24, host: "Alex Kumar" },
    { id: 4, name: "Mental Health Safe Space", type: "private", active: 8 },
  ];

  const currentUsers = [
    { id: 1, name: "Sarah Jenkins", role: "mentor", speaking: true, muted: false, isAnon: false },
    { id: 2, name: "Anonymous Student", role: "fresher", speaking: false, muted: true, isAnon: true },
    { id: 3, name: "John Doe", role: "fresher", speaking: false, muted: false, isAnon: false },
    { id: 4, name: "Alex Kumar", role: "alumni", speaking: false, muted: true, isAnon: false },
    { id: 5, name: "Anonymous User", role: "fresher", speaking: false, muted: true, isAnon: true },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex bg-slate-900 rounded-3xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300 text-slate-100 font-sans">
      
      {/* Rooms Sidebar */}
      <div className="w-64 bg-slate-800 flex flex-col hidden md:flex border-r border-slate-700/50">
        <div className="p-4 shadow-sm border-b border-slate-700/50">
          <h2 className="text-lg font-black tracking-wide text-white flex items-center gap-2">
            <Volume2 className="text-indigo-400" size={20} /> Audio Rooms
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2 flex justify-between items-center">
              Public Channels
              {isMentor && <button className="hover:text-white"><UserPlus size={14}/></button>}
            </div>
            {rooms.filter(r => r.type === 'public').map(room => (
              <button 
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md group transition-colors ${activeRoom === room.id ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'}`}
              >
                <div className="flex items-center gap-1.5">
                  <Volume2 size={16} className={activeRoom === room.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'} />
                  <span className="font-medium text-sm truncate">{room.name}</span>
                </div>
                <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded-full">{room.active}</span>
              </button>
            ))}
          </div>

          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2 flex justify-between items-center">
              Mentorship Sessions
              {isMentor && <button className="hover:text-white"><UserPlus size={14}/></button>}
            </div>
            {rooms.filter(r => r.type === 'mentorship').map(room => (
              <button 
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`w-full flex flex-col items-start px-2 py-2 rounded-md group transition-colors ${activeRoom === room.id ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'}`}
              >
                <div className="w-full flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <Video size={16} className={activeRoom === room.id ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'} />
                    <span className="font-medium text-sm truncate">{room.name}</span>
                  </div>
                  <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded-full">{room.active}</span>
                </div>
                <div className="text-[10px] text-emerald-400/80 ml-5 flex items-center gap-1">
                  Hosted by {room.host}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* User Controls Panel (Discord style) */}
        <div className="bg-slate-900/50 p-3 flex items-center justify-between border-t border-slate-700/50">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                {isAnonymous ? <Ghost size={14} /> : (isMentor ? 'M' : 'JD')}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{isAnonymous ? 'Anonymous' : (isMentor ? 'Mentor' : 'John Doe')}</div>
              <div className="text-[10px] text-slate-400 truncate">#cfass-{Math.floor(Math.random() * 9000) + 1000}</div>
            </div>
          </div>
          <div className="flex gap-1 shrink-0">
            <button onClick={() => setIsMuted(!isMuted)} className={`p-1.5 rounded hover:bg-slate-700 transition-colors ${isMuted ? 'text-red-400' : 'text-slate-300'}`}>
              {isMuted ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            <button onClick={() => setIsDeafened(!isDeafened)} className={`p-1.5 rounded hover:bg-slate-700 transition-colors ${isDeafened ? 'text-red-400' : 'text-slate-300'}`}>
              <Headphones size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Room Area */}
      <div className="flex-1 flex flex-col bg-slate-800/50">
        {!activeRoom ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6">
              <Volume2 size={48} className="text-slate-600" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">No Room Selected</h2>
            <p>Select a voice channel from the sidebar to join.</p>
            {isMentor && (
              <button className="mt-6 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md font-semibold transition-colors flex items-center gap-2">
                <Video size={18} /> Host a Mentorship Session
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Room Header */}
            <div className="h-14 border-b border-slate-700/50 flex items-center justify-between px-6 bg-slate-800 shrink-0">
              <div className="flex items-center gap-2">
                <Volume2 size={24} className="text-slate-400" />
                <h2 className="text-lg font-bold text-white">{rooms.find(r => r.id === activeRoom)?.name}</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400 font-medium">Join As:</span>
                  <button 
                    onClick={() => setIsAnonymous(!isAnonymous)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold transition-all ${isAnonymous ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-slate-700 text-slate-300 border border-slate-600 hover:bg-slate-600'}`}
                  >
                    {isAnonymous ? <Ghost size={16} /> : <Shield size={16} />}
                    {isAnonymous ? 'Anonymous' : 'Student'}
                  </button>
                </div>
                <div className="h-6 w-px bg-slate-700"></div>
                <button onClick={() => setActiveRoom(null)} className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-md text-sm font-semibold transition-colors">
                  <LogOut size={16} /> Disconnect
                </button>
              </div>
            </div>

            {/* Room Grid (Discord Video/Voice Grid style) */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {currentUsers.map((user) => (
                  <div 
                    key={user.id} 
                    className={`relative bg-slate-900 rounded-xl aspect-video flex flex-col items-center justify-center p-4 border-2 transition-all ${user.speaking ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-slate-800 hover:border-slate-700'}`}
                  >
                    <div className="relative">
                      <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg ${user.isAnon ? 'bg-indigo-900 text-indigo-400' : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'} ${user.speaking ? 'animate-pulse' : ''}`}>
                        {user.isAnon ? <Ghost size={36} /> : user.name.charAt(0)}
                      </div>
                      {user.muted && (
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center border-2 border-slate-800">
                          <MicOff size={12} className="text-red-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center bg-slate-900/80 backdrop-blur rounded px-2 py-1">
                      <span className="text-xs font-semibold text-white truncate max-w-[80%]">{user.name}</span>
                      {user.role === 'mentor' || user.role === 'alumni' ? (
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Host</span>
                      ) : null}
                    </div>
                  </div>
                ))}

                {/* You */}
                <div className={`relative bg-slate-900 rounded-xl aspect-video flex flex-col items-center justify-center p-4 border-2 transition-all ${!isMuted && !isDeafened ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-slate-800'}`}>
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg ${isAnonymous ? 'bg-indigo-900 text-indigo-400' : 'bg-indigo-500 text-white'} ${!isMuted && !isDeafened ? 'animate-pulse' : ''}`}>
                      {isAnonymous ? <Ghost size={36} /> : (isMentor ? 'M' : 'JD')}
                    </div>
                    {(isMuted || isDeafened) && (
                      <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center border-2 border-slate-800">
                        <MicOff size={12} className="text-red-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center bg-slate-900/80 backdrop-blur rounded px-2 py-1 border border-slate-700/50">
                    <span className="text-xs font-semibold text-white truncate max-w-[80%]">{isAnonymous ? 'Anonymous (You)' : (isMentor ? 'Mentor (You)' : 'John Doe (You)')}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Room Chat/Controls */}
            <div className="h-16 bg-slate-900 border-t border-slate-700/50 flex items-center justify-center gap-4 shrink-0 px-6">
              <button onClick={() => setIsMuted(!isMuted)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-slate-700 text-white hover:bg-slate-600'}`}>
                {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <button onClick={() => setIsDeafened(!isDeafened)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isDeafened ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-slate-700 text-white hover:bg-slate-600'}`}>
                <Headphones size={20} />
              </button>
              <button className="w-12 h-12 rounded-full bg-slate-700 text-white hover:bg-slate-600 flex items-center justify-center transition-all">
                <Video size={20} />
              </button>
              <div className="h-8 w-px bg-slate-700 mx-2"></div>
              <button onClick={() => setActiveRoom(null)} className="w-12 h-12 rounded-full bg-red-500 text-white hover:bg-red-600 flex items-center justify-center transition-all shadow-lg shadow-red-500/20">
                <LogOut size={20} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
