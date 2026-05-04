import { Link } from "react-router-dom";
import { Users, Shield, MessageCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <header className="glass fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary-600 tracking-tight">CFASS</div>
          <nav className="space-x-6">
            <Link to="/auth" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Login</Link>
            <Link to="/auth" className="bg-primary-600 text-white px-5 py-2 rounded-full font-medium hover:bg-primary-700 transition-all shadow-md hover:shadow-lg">Get Started</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-primary-700 font-semibold text-sm mb-4">
            Welcome to the future of college communities
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Your Safe Space to <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-600">Start College Life Right</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Seamlessly connect with mentors, faculty, and alumni for guidance, support, and community building in your crucial first year.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
            <Link to="/auth?role=fresher" className="w-full sm:w-auto px-8 py-3 rounded-full bg-slate-900 text-white font-semibold text-lg hover:bg-slate-800 transition-all shadow-xl hover:-translate-y-1">
              Join as Fresher
            </Link>
            <Link to="/auth?role=mentor" className="w-full sm:w-auto px-8 py-3 rounded-full bg-white text-slate-900 border border-slate-200 font-semibold text-lg hover:bg-slate-50 transition-all shadow-md hover:-translate-y-1">
              Join as Mentor
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto mt-32 grid md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Mentorship Matching", desc: "AI-driven matching connects you with the perfect senior or alumni mentor based on your goals and interests." },
            { icon: MessageCircle, title: "Anonymous Chat", desc: "Ask questions without hesitation. Our anonymous mode ensures you can seek help in a judgment-free zone." },
            { icon: Shield, title: "Verified Resources", desc: "Access a curated library of academic, extracurricular, and mental health resources verified by faculty." }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Placeholder */}
        <div className="max-w-7xl mx-auto mt-32 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Loved by students</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass p-6 rounded-2xl text-left relative overflow-hidden">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full" />
                  <div>
                    <div className="font-semibold text-slate-900">Student {i}</div>
                    <div className="text-sm text-slate-500">Computer Science, 1st Year</div>
                  </div>
                </div>
                <p className="text-slate-600">"CFASS helped me find the perfect mentor when I was struggling with my first semester. It's a game changer."</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold text-white tracking-tight">CFASS</div>
          <div className="flex gap-6">
            <button onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">About</button>
            <button onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Contact</button>
            <button onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Privacy</button>
            <button onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Terms</button>
          </div>
          <div className="text-sm">© 2026 CFASS. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
