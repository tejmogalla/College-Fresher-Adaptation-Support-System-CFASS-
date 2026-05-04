import { useState, useRef, useEffect } from "react";
import { Send, MoreVertical, Shield, Ghost, Search } from "lucide-react";

export default function ChatPage() {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [activeChatId, setActiveChatId] = useState(0);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef(null);

  const [chats, setChats] = useState([
    { 
      id: 0, 
      name: "Sarah Jenkins", 
      unread: 0, 
      status: "Online", 
      messages: [
        { id: 1, sender: "them", text: "Hey! I saw you were asking about web development roadmaps.", time: "10:28 AM" },
        { id: 2, sender: "them", text: "Here is the roadmap for React. Let me know if you have any questions!", time: "10:30 AM" },
        { id: 3, sender: "me", text: "Thank you so much! This is really helpful. What projects should I start with?", time: "10:35 AM" }
      ]
    },
    { 
      id: 1, 
      name: "Anonymous Mentor", 
      unread: 1, 
      status: "Offline", 
      messages: [
        { id: 1, sender: "them", text: "Don't worry, the first semester is always tough.", time: "Yesterday" }
      ]
    },
    { 
      id: 2, 
      name: "CS Study Group", 
      unread: 5, 
      status: "3 Online", 
      messages: [
        { id: 1, sender: "them", text: "Who is up for library session?", time: "Yesterday" }
      ]
    }
  ]);

  const activeChat = chats.find(c => c.id === activeChatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, activeChatId]);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      sender: "me",
      text: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(chats.map(chat => {
      if (chat.id === activeChatId) {
        return { ...chat, messages: [...chat.messages, newMessage] };
      }
      return chat;
    }));
    
    setMessageInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      {/* Sidebar */}
      <div className="w-80 border-r border-slate-200 flex flex-col hidden lg:flex">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => {
            const isActive = chat.id === activeChatId;
            const lastMessage = chat.messages[chat.messages.length - 1];
            
            return (
              <div 
                key={chat.id} 
                onClick={() => {
                  setActiveChatId(chat.id);
                  setChats(chats.map(c => c.id === chat.id ? { ...c, unread: 0 } : c));
                }}
                className={`p-4 flex items-center gap-3 cursor-pointer border-b border-slate-50 transition-colors ${isActive ? 'bg-primary-50 border-primary-100' : 'hover:bg-slate-50'}`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex-shrink-0 flex items-center justify-center text-white font-bold shadow-sm">
                  {chat.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className={`font-semibold text-sm truncate ${isActive ? 'text-primary-700' : 'text-slate-900'}`}>{chat.name}</span>
                    <span className={`text-xs ${isActive ? 'text-primary-600 font-medium' : 'text-slate-400'}`}>{lastMessage?.time}</span>
                  </div>
                  <div className="text-xs text-slate-500 truncate">{lastMessage?.text}</div>
                </div>
                {chat.unread > 0 && (
                  <div className="w-5 h-5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50">
        {/* Chat Header */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold shadow-sm">
              {activeChat?.name.charAt(0)}
            </div>
            <div>
              <div className="font-bold text-slate-900">{activeChat?.name}</div>
              <div className={`text-xs font-medium flex items-center gap-1 ${activeChat?.status === 'Online' ? 'text-green-600' : 'text-slate-500'}`}>
                {activeChat?.status === 'Online' && <div className="w-2 h-2 rounded-full bg-green-500"></div>} 
                {activeChat?.status}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all">
              <Search size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-center">
            <span className="bg-slate-200 text-slate-500 text-xs font-semibold px-3 py-1 rounded-full">Today</span>
          </div>

          {activeChat?.messages.map((msg, idx) => (
            <div key={idx} className={`flex flex-col gap-1 max-w-[80%] ${msg.sender === 'me' ? 'items-end self-end ml-auto' : 'items-start'}`}>
              <div className={`p-3 rounded-2xl shadow-sm ${
                msg.sender === 'me' 
                  ? 'bg-primary-600 text-white rounded-tr-sm shadow-md' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm'
              }`}>
                {msg.text}
              </div>
              <span className={`text-[10px] text-slate-400 font-medium ${msg.sender === 'me' ? 'mr-1' : 'ml-1'}`}>
                {msg.time}
                {msg.sender === 'me' && isAnonymous && " (Sent Anonymously)"}
              </span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all shadow-inner">
            <button 
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`p-2 rounded-xl transition-colors shrink-0 group relative ${isAnonymous ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200'}`}
              title="Toggle Anonymous Mode"
            >
              {isAnonymous ? <Ghost size={20} /> : <Shield size={20} />}
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {isAnonymous ? 'Anonymous Mode ON' : 'Anonymous Mode OFF'}
              </div>
            </button>
            <textarea 
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyDown={handleKeyPress}
              rows="1"
              placeholder={isAnonymous ? "Typing anonymously..." : "Type a message..."}
              className="flex-1 bg-transparent border-none focus:outline-none resize-none py-2 px-2 text-sm max-h-32"
            />
            <button onClick={handleSendMessage} className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-transform active:scale-95 shadow-md shrink-0">
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
