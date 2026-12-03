import { useState, useEffect } from "react";
import { FaSearch, FaTimes, FaStar, FaQuoteLeft, FaGraduationCap, FaTrophy } from "react-icons/fa";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Foooter";
import SEO from "../components/layout/SEO";

const CLASSES  = ['All', 'Reception 1', 'Reception 2', 'Pre-k', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6', 'JSS 1', 'JSS 2', 'JSS 3', 'SSS 1', 'SSS 2', 'SSS 3']

const SESSIONS = ["2026/2027","2025/2026", "2024/2025", "2023/2024", "2022/2023",];

// ── Fetch ─────────────────────────────────────────────────────────
const fetchYearbook = async (session) => {
  const res = await fetch(
    `https://royalgemschoolsbackend.vercel.app/api/yearbook/public?session=${encodeURIComponent(session)}`
  );
  if (!res.ok) throw new Error("Failed to load yearbook");
  const ct = res.headers.get("content-type") ?? "";
  if (!ct.includes("application/json"))
    throw new Error("Server returned an unexpected response.");
  return res.json();
};

// ── Avatar ────────────────────────────────────────────────────────
const Avatar = ({ name }) => {
  const initials = name.split(" ").map((w) => w[0]?.toUpperCase() ?? "").slice(0, 2).join("");
  const palettes = [
    ["#702b70", "#24152d"],
    ["#525fe1", "#3340c4"],
    ["#f056f0", "#702b70"],
  ];
  const [from, to] = palettes[name.charCodeAt(0) % palettes.length];
  return (
    <div
      className="w-full h-full flex items-center justify-center text-white font-bold text-3xl select-none"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials}
    </div>
  );
};

// ── Featured card ─────────────────────────────────────────────────
const FeaturedCard = ({ entry }) => (
  
  <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white shadow-sm transition-all duration-300 hover:shadow-[0_18px_42px_rgba(47,25,61,0.12)] sm:flex-row">
    {/* Photo */}
    <div className="relative h-56 w-full shrink-0 overflow-hidden bg-[#f7eef8] sm:h-auto sm:w-56">
      {entry.photo
        ? <img src={entry.photo} alt={entry.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        : <Avatar name={entry.name} />
      }
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#702b70] px-3 py-1.5 text-[10px] font-bold text-white">
        <FaStar className="text-[8px] text-[#f7a5f2]" /> Featured
      </div>
    </div>

    {/* Info */}
    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-7">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="font-jost text-xl font-bold leading-tight text-[#24152d]">{entry.name}</h3>
          {entry.nickname && (
            <p className="mt-0.5 text-sm font-semibold text-[#702b70]">"{entry.nickname}"</p>
          )}
          <p className="text-xs text-gray-400 mt-1">{entry.regNumber}</p>
        </div>
        <span className="whitespace-nowrap rounded-full border border-[#ebe6ef] bg-[#f7eef8] px-3 py-1.5 text-xs font-semibold text-[#702b70]">
          {entry.classArm}
        </span>
      </div>

      {entry.quote && (
        <div className="flex gap-3 rounded-xl bg-[#f8f6fa] px-4 py-3">
          <FaQuoteLeft className="mt-0.5 flex-shrink-0 text-base text-[#cbb5d3]" />
          <p className="text-sm italic leading-relaxed text-slate-600">{entry.quote}</p>
        </div>
      )}

      {entry.ambition && (
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-700">Ambition — </span>{entry.ambition}
        </p>
      )}

      {entry.awards?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto pt-1">
          {entry.awards.map((a, i) => (
            <span key={i} className="flex items-center gap-1.5 rounded-full border border-[#ebe6ef] bg-[#f7eef8] px-3 py-1 text-xs font-semibold text-[#702b70]">
              <FaTrophy className="text-[9px] text-[#f056f0]" /> {a}
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

// ── Student card ──────────────────────────────────────────────────
const StudentCard = ({ entry }) => (
  <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(47,25,61,0.12)]">
    {/* Photo */}
    <div className="relative h-48 shrink-0 overflow-hidden bg-[#f7eef8]">
      {entry.photo
        ? <img src={entry.photo} alt={entry.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        : <Avatar name={entry.name} />
      }
    </div>

    {/* Info */}
    <div className="flex flex-1 flex-col gap-2 p-4">
      <div>
        <h3 className="font-jost text-sm font-bold leading-tight text-[#24152d]">{entry.name}</h3>
        {entry.nickname && (
          <p className="text-[11px] text-[#f056f0] font-semibold mt-0.5">"{entry.nickname}"</p>
        )}
      </div>

      <div className="flex items-center justify-between gap-1">
        <span className="text-[10px] text-gray-400">{entry.regNumber}</span>
        <span className="rounded-full border border-[#ebe6ef] bg-[#f7eef8] px-2 py-0.5 text-[10px] font-semibold text-[#702b70]">
          {entry.classArm}
        </span>
      </div>

      {entry.quote && (
        <p className="line-clamp-2 border-l-2 border-[#d9c6e0] pl-2 text-[11px] italic leading-relaxed text-slate-600">
          {entry.quote}
        </p>
      )}

      {entry.ambition && (
        <p className="text-[11px] text-gray-500 line-clamp-1 mt-auto">
          <span className="font-semibold text-gray-600">Dreams: </span>{entry.ambition}
        </p>
      )}

      {entry.awards?.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-2 border-t border-gray-50 mt-auto">
          {entry.awards.slice(0, 2).map((a, i) => (
            <span key={i} className="rounded-full bg-[#f7eef8] px-2 py-0.5 text-[10px] font-medium text-[#702b70]">
              {a}
            </span>
          ))}
          {entry.awards.length > 2 && (
            <span className="text-[10px] text-gray-400">+{entry.awards.length - 2} more</span>
          )}
        </div>
      )}
    </div>
  </div>
);

// ── Skeleton ──────────────────────────────────────────────────────
const Skeleton = () => (
  <div className="animate-pulse overflow-hidden rounded-2xl border border-[#ebe6ef] bg-white">
    <div className="h-48 bg-gray-100" />
    <div className="p-4 flex flex-col gap-2.5">
      <div className="h-3 bg-gray-100 rounded-full w-3/4" />
      <div className="h-2.5 bg-gray-100 rounded-full w-1/2" />
      <div className="h-2.5 bg-gray-100 rounded-full w-full" />
      <div className="h-2.5 bg-gray-100 rounded-full w-4/5" />
    </div>
  </div>
);

// ── Main ──────────────────────────────────────────────────────────
export default function Yearbook() {
  const [entries,       setEntries]       = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState("");
  const [search,        setSearch]        = useState("");
  const [filterClass,   setFilterClass]   = useState("All");
  const [filterSession, setFilterSession] = useState("2024/2025");

  const load = (session) => {
    setLoading(true); setError("");
    fetchYearbook(session)
      .then(setEntries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    fetchYearbook(filterSession)
      .then((data) => { if (active) setEntries(data); })
      .catch((e) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [filterSession]);

  // ── Filter + group ──
  const filtered = entries.filter((e) => {
    const q      = search.toLowerCase();
    const matchQ = !q || e.name.toLowerCase().includes(q) || e.regNumber.toLowerCase().includes(q) || (e.nickname ?? "").toLowerCase().includes(q);
    const matchC = filterClass === "All" || e.classArm === filterClass;
    return matchQ && matchC;
  });

  const featured = filtered.filter((e) => e.isFeatured);
  const regular  = filtered.filter((e) => !e.isFeatured);

  const byClass = regular.reduce((acc, e) => {
    const key = e.classArm || "Other";
    if (!acc[key]) acc[key] = [];
    acc[key].push(e);
    return acc;
  }, {});

  const sortedClasses = [
    ...CLASSES.filter((className) => className !== "All" && byClass[className]),
    ...Object.keys(byClass).filter((className) => !CLASSES.includes(className)).sort(),
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f8f6fa]">
      <SEO
        title="Student Yearbook | Royal Gem Schools"
        description="Celebrate the achievements, ambitions and memories of Royal Gem Schools students."
        url="https://www.royalgemschools.com/yearbook"
      />
      <Navbar />
      {/* ── HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#702b70] text-white">
        <div aria-hidden="true" className="absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10" />
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-14 text-center sm:px-8 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white/85">
            <FaGraduationCap className="text-[10px] text-[#f7a5f2]" /> {filterSession} Academic Session
          </div>
          <h1 className="font-jost text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Celebrating our <span className="text-[#f7a5f2]">Royal Gems</span>
          </h1>
          <p className="max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Celebrating the brilliant minds, big dreams, and unforgettable memories of our graduating students.
          </p>

          <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
            {SESSIONS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  if (filterSession !== s) {
                    setLoading(true);
                    setError("");
                    setFilterSession(s);
                  }
                }}
                aria-pressed={filterSession === s}
                className={`rounded-xl px-3 py-2 text-xs font-semibold transition sm:px-4 ${
                  filterSession === s
                    ? "bg-white text-[#702b70]"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Stats */}
          {!loading && !error && (
            <div className="flex items-center gap-6 mt-2 flex-wrap justify-center">
              {[
                { value: entries.length,                            label: "Students"  },
                { value: entries.filter(e => e.isFeatured).length,  label: "Featured"  },
                { value: sortedClasses.length,                      label: "Classes"   },
              ].map((s) => (
                <div key={s.label} className="min-w-20 text-center">
                  <p className="font-jost text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-xs uppercase tracking-wider text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── SEARCH & FILTER ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 md:px-10">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#ebe6ef] bg-white p-4 shadow-sm">
          {/* Search input */}
          <div className="relative flex-1 min-w-[200px]">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, nickname or reg number…"
              className="h-11 w-full rounded-xl border border-[#ebe6ef] bg-[#fbf9fc] pl-9 pr-10 text-sm text-[#30243a] placeholder:text-slate-400 transition focus:border-[#525fe1] focus:bg-white focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500">
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>

          {/* Class filter */}
          <div className="flex flex-wrap gap-1.5">
            {CLASSES.map((c) => (
              <button
                key={c}
                onClick={() => setFilterClass(c)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-200
                  ${filterClass === c
                    ? "border-[#702b70] bg-[#702b70] text-white"
                    : "border-[#ebe6ef] bg-white text-slate-600 hover:border-[#f056f0] hover:text-[#702b70]"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTENT ────────────────────────────────────────────────── */}
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 pb-20 sm:px-8 md:px-10">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <div className="bg-white rounded-3xl h-48 border border-gray-100 animate-pulse" />
              <div className="bg-white rounded-3xl h-48 border border-gray-100 animate-pulse" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <Skeleton key={i} />)}
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center py-20 gap-4">
            <p className="text-5xl">📖</p>
            <p className="font-bold text-gray-800 text-lg">Could not load yearbook</p>
            <p className="text-sm text-gray-400">{error}</p>
            <button
              onClick={() => load(filterSession)}
              className="mt-2 rounded-full bg-[#f056f0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#702b70]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center py-24 gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f7eef8] text-3xl">🎓</div>
            <p className="font-bold text-gray-800">No students found</p>
            <p className="text-sm text-gray-400">Try a different name, class, or session</p>
          </div>
        )}

        {/* Results */}
        {!loading && !error && filtered.length > 0 && (
          <>
            {/* Featured */}
            {featured.length > 0 && (
              <section className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="font-bold text-gray-900 text-base flex items-center gap-2">
                    <span className="text-[#f056f0]">⭐</span> Featured Students
                  </h2>
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400">{featured.length} student{featured.length !== 1 ? "s" : ""}</span>
                </div>
                <div className="flex flex-col gap-3">
                  {featured.map((e) => <FeaturedCard key={e._id} entry={e} />)}
                </div>
              </section>
            )}

            {/* By class */}
            {sortedClasses.map((cls) => (
              <section key={cls} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="font-bold text-gray-900 text-base">{cls}</h2>
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2.5 py-1 rounded-full">
                    {byClass[cls].length} student{byClass[cls].length !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {byClass[cls].map((e) => <StudentCard key={e._id} entry={e} />)}
                </div>
              </section>
            ))}

            {/* Flat grid when one class selected */}
            {filterClass !== "All" && sortedClasses.length === 0 && regular.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {regular.map((e) => <StudentCard key={e._id} entry={e} />)}
              </div>
            )}
          </>
        )}
      </div>

  
      <Footer />
    </div>
  );
}