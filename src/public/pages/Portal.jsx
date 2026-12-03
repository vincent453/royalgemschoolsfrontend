import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo           from "../../assets/img/logo.png";
import schoolPhoto from "../../assets/img/homebg.png";
import family         from "../../assets/img/family.png";
import student        from "../../assets/img/graduate.png";
import { BookOpen, ClipboardList, EyeClosed, EyeIcon } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import SEO from "../components/layout/SEO";

const API = import.meta.env.VITE_API_URL ?? "https://royalgemschoolsbackend.vercel.app";

const PORTALS = {
  student: {
    label:         "Student",
    emoji:         <img src={student} className="w-5" alt="student" />,
    idLabel:       "Registration Number",
    idPlaceholder: "e.g. RGS/2024/001",
    idHint:        "Given to you by the school",
    pinHint:       "Given to you during enrollment",
    welcome:       "Access your results, timetable, attendance record and fee statements — all in one place.",
    redirectTo:    "/student/dashboard",
    tabColor:      "border-[#702b70] bg-[#f7eef8] text-[#702b70]",
    tabInactive:   "border-[#ebe6ef] bg-white text-slate-500",
    accent:        "#f056f0",
    badgeText:     "Student Portal",
    badgeBg:       "bg-[#f7eef8] text-[#702b70]",
  },
  parent: {
    label:         "Parent / Guardian",
    emoji:         <img src={family} className="w-5" alt="parent" />,
    idLabel:       "Child's Registration Number",
    idPlaceholder: "e.g. RGS/2024/001",
    idHint:        "Use your child's registration number",
    pinHint:       "Use your child's PIN from the school",
    welcome:       "Monitor your child's academic progress, results, attendance and fee payments from anywhere.",
    redirectTo:    "/parent/dashboard",
    tabColor:      "border-[#702b70] bg-[#f7eef8] text-[#702b70]",
    tabInactive:   "border-[#ebe6ef] bg-white text-slate-500",
    accent:        "#f056f0",
    badgeText:     "Parent Portal",
    badgeBg:       "bg-[#f7eef8] text-[#702b70]",
  },
};

const STATS = [
  { label: "Students Enrolled", value: "1,200+" },
  { label: "Academic Sessions", value: "10+"    },
  { label: "Awards Won",        value: "48"     },
];

const INFO = [
  { icon: "📍", text: "15, Royal Gem Avenue, Ayonnusi Estate, off Sagamu Road, Ikorodu" },
  { icon: "📍", text: "6, Main Street, Suncity Estate, around Galadimawa, Abuja" },
  { icon: "📞", text: "+234 906 565 0959 | +234 703 719 9498 | +234 803 409 1055" },
  { icon: "✉️", text: "school.royalgem@gmail.com" },
  { icon: "🌐", text: "www.royalgemschools.com" },
];

export default function Portal() {
  const navigate = useNavigate();

  const [tab,     setTab]     = useState("student");
  const [id,      setId]      = useState("");
  const [pin,     setPin]     = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [shake,   setShake]   = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  // If already logged in as student/parent redirect
  useEffect(() => {
    const token = localStorage.getItem("portalToken");
    const role  = localStorage.getItem("portalRole");
    if (!token || !role) return;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload.studentId) {
        navigate(role === "parent" ? "/parent/dashboard" : "/student/dashboard");
      }
    } catch {
      localStorage.removeItem("portalToken");
      localStorage.removeItem("portalRole");
    }
  }, [navigate]);

  const portal = PORTALS[tab];

  const switchTab = (t) => {
    setTab(t); setId(""); setPin(""); setError(""); setShowPin(false);
  };

  const triggerError = (msg) => {
    setError(msg); setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!id.trim() || !pin.trim()) { triggerError("Please fill in all fields."); return; }
    if (pin.length < 4)            { triggerError("PIN must be at least 4 characters."); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/api/pins/login`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          regNumber: id.trim().toUpperCase(),
          pin:       pin.trim().toUpperCase(),
          role:      tab,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        triggerError(data.message ?? "Invalid credentials.");
        return;
      }

      // Store token separately from admin token
      localStorage.setItem("portalToken", data.token);
      localStorage.setItem("portalRole",  data.role);
      localStorage.setItem("portalStudent", JSON.stringify(data.student));

      navigate(portal.redirectTo);
    } catch {
      triggerError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isStudent = tab === "student";

  return (
    <>
      <SEO
        title="Parents and Students Portal | Royal Gem Schools"
        description="Secure portal login for Royal Gem Schools parents and students."
        keywords=""
        url="https://www.royalgemschools.com/portal"
        noIndex
      />
    <div>
      <Navbar />
      <main className="relative min-h-[calc(100vh-7rem)] overflow-hidden bg-[#f8f6fa] px-4 py-8 sm:px-6 sm:py-12">

        <div className={`relative z-10 mx-auto flex w-full max-w-6xl flex-col items-stretch gap-6 transition-all duration-700 lg:flex-row ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>

          {/* ── LEFT PANEL ── */}
          <section className="relative isolate flex min-h-[520px] flex-1 flex-col gap-5 overflow-hidden rounded-[1.75rem] p-6 text-white shadow-[0_24px_70px_rgba(47,25,61,0.18)] sm:p-9"
            style={{ backgroundImage: `linear-gradient(135deg, rgba(36,21,45,.93), rgba(112,43,112,.72)), url(${schoolPhoto})`, backgroundPosition: "center", backgroundSize: "cover" }}>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 p-2">
                <img src={logo} alt="" className="h-full w-full object-contain" />
              </div>
              <div>
                <h1 className="font-jost text-xl font-bold tracking-tight">Royal Gem Schools</h1>
                  <p className="mt-0.5 text-xs italic text-white/70">Nurturing to Flourish</p>
              </div>
            </div>

            <div className="border-t border-white/20" />
            <p className="max-w-md text-sm leading-7 text-white/85 sm:text-base">{portal.welcome}</p>

            <div className="grid grid-cols-3 gap-2">
              {STATS.map(stat => (
                <div key={stat.label} className="flex flex-col items-center gap-1 rounded-2xl border border-white/15 bg-white/[0.08] p-3">
                  <span className="text-lg font-bold">{stat.value}</span>
                  <span className="text-[10px] text-white/65 text-center leading-tight">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/20" />

            <div className="flex flex-col gap-2.5">
              {INFO.map(item => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-sm shrink-0">{item.icon}</span>
                  <span className="text-xs text-white/80 leading-snug">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 bg-white/12 border border-white/20 rounded-full px-4 py-2 self-start">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#f7a5f2]" />
              <span className="whitespace-nowrap text-[11px] text-white/85">2024/2025 Session · 2nd Term</span>
            </div>
          </section>

          {/* ── RIGHT PANEL ── */}
          <div className="flex-1 flex flex-col gap-4">

            {/* Tab switcher */}
            <div className="flex gap-3">
              {Object.entries(PORTALS).map(([key, p]) => (
                <button key={key} onClick={() => switchTab(key)}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition-all duration-300
                    ${tab === key ? p.tabColor : p.tabInactive}`}>
                  <span className="text-lg">{p.emoji}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>

            {/* Form card */}
            <div className={`flex flex-col gap-6 rounded-[1.75rem] border border-[#ebe6ef] bg-white p-5 shadow-[0_20px_56px_rgba(47,25,61,0.08)] transition-all duration-300 sm:p-8 ${shake ? "animate-[shake_0.5s_ease]" : ""}`}
              style={{ borderTop: `3px solid ${portal.accent}` }}>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                  style={{ background: "#f5eaf5", border: `1.5px solid ${portal.accent}33` }}>
                  {portal.emoji}
                </div>
                <div>
                  <h2 className="font-jost text-xl font-bold tracking-tight text-[#24152d]">{portal.label} Login</h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {isStudent ? "Access your academic portal" : "Access your child's portal"}
                  </p>
                </div>
                <span className={`ml-auto text-[11px] font-semibold px-3 py-1 rounded-full ${portal.badgeBg}`}>
                  {portal.badgeText}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Registration Number */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-[#24152d]">
                    {portal.idLabel}
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-base pointer-events-none">🪪</span>
                    <input type="text" value={id}
                      onChange={e => setId(e.target.value.toUpperCase())}
                      placeholder={portal.idPlaceholder}
                      autoComplete="username" spellCheck={false}
                      className="h-12 w-full rounded-xl border border-[#e7e1eb] bg-[#fbf9fc] pl-10 pr-4 text-sm text-[#30243a] placeholder:text-slate-400 transition-all focus:border-[#525fe1] focus:outline-none"
                      onFocus={e => { e.target.style.borderColor = portal.accent; e.target.style.boxShadow = `0 0 0 3px ${portal.accent}20`; }}
                      onBlur={e  => { e.target.style.borderColor = "#e5e7eb";     e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{portal.idHint}</span>
                </div>

                {/* PIN */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-[#24152d]">PIN</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-base pointer-events-none">🔐</span>
                    <input type={showPin ? "text" : "password"} value={pin}
                      onChange={e => setPin(e.target.value.replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,12))}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      className="h-12 w-full rounded-xl border border-[#e7e1eb] bg-[#fbf9fc] pl-10 pr-12 text-sm text-[#30243a] placeholder:text-slate-400 transition-all focus:border-[#525fe1] focus:outline-none"
                      style={{ letterSpacing: showPin ? "normal" : "6px" }}
                      onFocus={e => { e.target.style.borderColor = portal.accent; e.target.style.boxShadow = `0 0 0 3px ${portal.accent}20`; }}
                      onBlur={e  => { e.target.style.borderColor = "#e5e7eb";     e.target.style.boxShadow = "none"; }}
                    />
                    <button type="button" onClick={() => setShowPin(p => !p)}
                      className="absolute right-3.5 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-none">
                      {showPin ? <EyeIcon /> : <EyeClosed />}
                    </button>
                  </div>
                  <span className="text-xs text-slate-500">{portal.pinHint}</span>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                    <span>⚠️</span> {error}
                  </div>
                )}

                {/* Submit */}
                <button type="submit" disabled={loading}
                  className="h-12 w-full rounded-full bg-[#f056f0] text-sm font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#702b70] disabled:cursor-not-allowed disabled:opacity-70">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Signing in…
                    </span>
                  ) : `Access ${portal.label} Portal →`}
                </button>

              </form>

              <div className="flex flex-col gap-2 border-t border-[#ebe6ef] pt-4 text-center">
                <p className="text-xs text-slate-500">
                  Forgot your PIN? Contact the school office or your class teacher.
                </p>
                <p className="text-xs text-slate-500">
                  Are you an admin or teacher?{" "}
                  <a href="/admin/portal" className="font-semibold hover:underline" style={{ color: portal.accent }}>
                    Staff Login →
                  </a>
                </p>
              </div>
            </div>

            {isStudent && (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#ebe6ef] bg-white p-4 shadow-sm">
                  <ClipboardList className="mb-2 text-[#f056f0]" size={20} />
                  <p className="text-sm font-bold text-gray-700">Assignments</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">Receive class work, submit files, and view grades.</p>
                </div>
                <div className="rounded-2xl border border-[#ebe6ef] bg-white p-4 shadow-sm">
                  <BookOpen className="mb-2 text-[#525fe1]" size={20} />
                  <p className="text-sm font-bold text-gray-700">Learning Resources</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">Explore study materials for your class.</p>
                </div>
              </div>
            )}

            <div className="flex gap-2 flex-wrap justify-center">
              {["🔒 Secure Login", "📋 WAEC Verified", "🏅 Award-Winning School"].map(t => (
                <span key={t} className="rounded-full border border-[#ebe6ef] bg-white px-3 py-1.5 text-xs font-medium text-[#702b70]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        </main>

        <style>{`
          @keyframes shake {
            0%,100% { transform:translateX(0); }
            20%     { transform:translateX(-8px); }
            40%     { transform:translateX(8px); }
            60%     { transform:translateX(-5px); }
            80%     { transform:translateX(5px); }
          }
        `}</style>
    </div>
    </>
  );
}