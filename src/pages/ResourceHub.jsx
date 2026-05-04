import { useState } from "react";
import { Search, Filter, ShieldCheck, Download, ExternalLink, BookOpen, GraduationCap, Briefcase, Heart } from "lucide-react";

export default function ResourceHub() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Resources", icon: null },
    { id: "academics", label: "Academics", icon: BookOpen },
    { id: "clubs", label: "Clubs", icon: GraduationCap },
    { id: "placements", label: "Placements", icon: Briefcase },
    { id: "mental-health", label: "Mental Health", icon: Heart },
  ];

  const resources = [
    { id: 1, title: "Data Structures & Algorithms Roadmap", category: "academics", author: "Prof. Alan Turing", verified: true, type: "PDF", views: "1.2k" },
    { id: 2, title: "How to ace your first interview", category: "placements", author: "Career Cell", verified: true, type: "Video", views: "850" },
    { id: 3, title: "Managing Exam Anxiety", category: "mental-health", author: "Wellness Center", verified: true, type: "Article", views: "420" },
    { id: 4, title: "Join the Robotics Club", category: "clubs", author: "Robotics Society", verified: false, type: "Link", views: "300" },
    { id: 5, title: "Previous Year CS101 Midterms", category: "academics", author: "Student Council", verified: false, type: "Drive", views: "2.1k" },
    { id: 6, title: "Top 50 LeetCode Questions", category: "placements", author: "Alex Kumar", verified: false, type: "Doc", views: "1.8k" },
  ];

  const filteredResources = activeCategory === "all" ? resources : resources.filter(r => r.category === activeCategory);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Resource Hub</h1>
          <p className="text-slate-500 text-sm">Find verified study materials, club info, and wellness resources.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors shadow-sm text-sm font-medium">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 hide-scrollbar">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all shadow-sm ${
              activeCategory === cat.id 
                ? "bg-slate-900 text-white shadow-md" 
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {cat.icon && <cat.icon size={16} className={activeCategory === cat.id ? "text-primary-400" : "text-slate-400"} />}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 group flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                resource.type === 'PDF' ? 'bg-red-50 text-red-600' :
                resource.type === 'Video' ? 'bg-purple-50 text-purple-600' :
                resource.type === 'Article' ? 'bg-blue-50 text-blue-600' :
                'bg-slate-100 text-slate-600'
              }`}>
                {resource.type}
              </span>
              {resource.verified && (
                <div className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded-full">
                  <ShieldCheck size={14} /> Verified
                </div>
              )}
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
              {resource.title}
            </h3>
            
            <div className="text-sm text-slate-500 mb-6 flex-1">
              By {resource.author} • {resource.views} views
            </div>
            
            <div className="flex gap-2 mt-auto pt-4 border-t border-slate-100">
              <button onClick={() => alert("Opening resource: " + resource.title)} className="flex-1 bg-primary-50 hover:bg-primary-100 text-primary-700 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                <ExternalLink size={16} /> Open
              </button>
              {resource.type === 'PDF' && (
                <button onClick={() => alert("Downloading: " + resource.title)} className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors border border-slate-200">
                  <Download size={18} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
