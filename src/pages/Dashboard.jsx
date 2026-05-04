import { useState, useEffect } from "react";
import { Sparkles, MessageSquare, BookOpen, Clock, Users, BarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [role, setRole] = useState("fresher");

  useEffect(() => {
    const savedRole = localStorage.getItem("cfass_role") || "fresher";
    setRole(savedRole);
  }, []);

  const isMentor = role === "mentor" || role === "alumni";

  const handleActionClick = () => {
    alert("Action recorded successfully!");
  };

  const handleNavigateChat = () => {
    navigate("/chat");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Welcome Banner */}
      <div className={`rounded-3xl p-8 text-white shadow-lg relative overflow-hidden ${isMentor ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : 'bg-gradient-to-r from-primary-600 to-indigo-600'}`}>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {isMentor ? 'Mentor' : 'John'}! 👋</h1>
          <p className="text-primary-100 max-w-lg">
            {isMentor 
              ? "Ready to guide? Check out your mentees or answer some incoming questions." 
              : "Ready to explore? Connect with mentors or check out new resources tailored for your journey."}
          </p>
        </div>
        <Sparkles className="absolute right-8 bottom-8 text-white/20 w-32 h-32" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {isMentor ? (
            <>
              {/* Mentor: Incoming Questions Section */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-slate-900">Incoming Questions Queue</h2>
                  <span className="bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded-full">3 New</span>
                </div>
                <div className="space-y-4">
                  {[
                    { q: "How do I start preparing for placements in 2nd year?", user: "Anonymous", tags: ["Placements", "General"] },
                    { q: "What are the best electives for AI/ML specialization?", user: "Rahul S.", tags: ["Academics"] }
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 border border-slate-100 rounded-2xl hover:border-emerald-200 hover:shadow-sm transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                          <Users size={12} /> {item.user}
                        </span>
                        <div className="flex gap-1">
                          {item.tags.map(t => <span key={t} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md">{t}</span>)}
                        </div>
                      </div>
                      <p className="font-medium text-slate-800 mb-3">{item.q}</p>
                      <button onClick={handleNavigateChat} className="text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors">
                        Answer
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mentor: Assigned Mentees */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Your Mentees</h2>
                  <button onClick={handleActionClick} className="text-sm font-medium text-emerald-600 hover:text-emerald-700">View All</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["Anjali M.", "Vikram P.", "Neha K."].map((mentee, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl hover:bg-slate-50">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold">{mentee[0]}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900 text-sm">{mentee}</div>
                        <div className="text-xs text-slate-500">1st Year, CS</div>
                      </div>
                      <button onClick={handleNavigateChat} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
                        <MessageSquare size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Fresher: Ask a Question Section */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Ask a Question</h2>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0" />
                  <div className="flex-1 space-y-3">
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                      rows="3"
                      placeholder="What's on your mind? You can ask anonymously..."
                    />
                    <div className="flex justify-between items-center">
                      <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-slate-900 transition-colors">
                        <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                        Ask anonymously
                      </label>
                      <button onClick={handleActionClick} className="bg-primary-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-primary-700 transition-all shadow-sm">
                        Post Question
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fresher: Suggested Mentors */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Suggested Mentors</h2>
                  <button onClick={handleActionClick} className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: "Sarah Jenkins", role: "3rd Year, CS", match: "98%", tags: ["AI/ML", "Internships"] },
                    { name: "Alex Kumar", role: "Alumni, SWE at Google", match: "94%", tags: ["Placements", "Web Dev"] }
                  ].map((mentor, idx) => (
                    <div key={idx} onClick={handleNavigateChat} className="border border-slate-100 rounded-2xl p-4 hover:border-primary-200 hover:shadow-md transition-all group cursor-pointer">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold">{mentor.name[0]}</div>
                          <div>
                            <div className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{mentor.name}</div>
                            <div className="text-xs text-slate-500">{mentor.role}</div>
                          </div>
                        </div>
                        <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-lg">{mentor.match}</span>
                      </div>
                      <div className="flex gap-2">
                        {mentor.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          {/* Recent Chats */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare size={18} className={isMentor ? "text-emerald-500" : "text-primary-500"} /> Recent Chats
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} onClick={handleNavigateChat} className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 -mx-2 rounded-xl transition-colors">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">M</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-slate-900 truncate">Mentorship Group {i+1}</div>
                    <div className="text-xs text-slate-500 truncate">Thanks for the advice!</div>
                  </div>
                  <div className="text-xs text-slate-400">2h</div>
                </div>
              ))}
            </div>
            <button onClick={handleNavigateChat} className={`w-full mt-4 py-2 text-sm font-medium rounded-xl transition-colors ${isMentor ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100' : 'text-primary-600 bg-primary-50 hover:bg-primary-100'}`}>
              Open Chat
            </button>
          </div>

          {/* Role specific widget */}
          {isMentor ? (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart size={18} className="text-emerald-500" /> Activity Analytics
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Questions Answered</span>
                  <span className="font-bold text-slate-900">42</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600">Average Rating</span>
                  <span className="font-bold text-slate-900 flex items-center">4.9 ⭐</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-slate-100 pt-3">
                  <span className="text-slate-600">Response Rate</span>
                  <span className="font-bold text-emerald-600">95%</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock size={18} className="text-orange-500" /> Reminders
              </h2>
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <div className="font-semibold text-orange-900 text-sm mb-1">Resume Review Workshop</div>
                <div className="text-xs text-orange-700">Tomorrow at 4:00 PM</div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
