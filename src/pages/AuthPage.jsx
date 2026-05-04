import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { User, BookOpen, GraduationCap, Briefcase } from "lucide-react";

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") || "fresher";
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(initialRole);
  
  const handleLogin = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      localStorage.setItem("cfass_role", role);
      navigate("/dashboard");
    }
  };

  const roles = [
    { id: "fresher", icon: User, label: "Fresher" },
    { id: "mentor", icon: GraduationCap, label: "Mentor" },
    { id: "faculty", icon: BookOpen, label: "Faculty" },
    { id: "alumni", icon: Briefcase, label: "Alumni" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Join CFASS</h1>
            <p className="text-slate-500">
              {step === 1 ? "Select your role to get started" : "Complete your profile"}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {step === 1 ? (
              <div className="grid grid-cols-2 gap-4">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all ${
                      role === r.id 
                        ? "border-primary-500 bg-primary-50 text-primary-700" 
                        : "border-slate-100 hover:border-slate-200 text-slate-600"
                    }`}
                  >
                    <r.icon size={24} className={role === r.id ? "text-primary-500" : ""} />
                    <span className="font-semibold">{r.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                  <select required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all bg-white">
                    <option value="">Select Department</option>
                    <option value="cs">Computer Science</option>
                    <option value="ec">Electronics</option>
                    <option value="me">Mechanical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Goals / Interests</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="e.g. AI, Web Dev, Placements" />
                </div>
              </div>
            )}

            <button type="submit" className="w-full py-4 rounded-xl bg-primary-600 text-white font-bold text-lg hover:bg-primary-700 transition-all shadow-md hover:shadow-lg">
              {step === 1 ? "Continue" : "Go to Dashboard"}
            </button>
          </form>
        </div>
        <div className="bg-slate-50 p-6 text-center text-sm text-slate-500 border-t border-slate-100">
          Already have an account? <button onClick={() => { setStep(1); navigate("/dashboard"); }} className="text-primary-600 font-semibold hover:underline">Log in</button>
        </div>
      </div>
    </div>
  );
}
