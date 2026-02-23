import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ── Sidebar ────────────────────────────────────────────────────────
const SIDEBAR_ITEMS = [
  { icon: "📊", label: "Dashboard",    path: "/recruiter"                },
  { icon: "💼", label: "My Jobs",      path: "/recruiter/jobs"           },
  { icon: "📋", label: "Applications", path: "/recruiter/applications"   },
  { icon: "👤", label: "Candidates",   path: "/recruiter/candidates"     },
  { icon: "📅", label: "Interviews",   path: "/recruiter/interviews"     },
  { icon: "💬", label: "Messages",     path: "/recruiter/messages", badge: 4 },
  { icon: "⚙️", label: "Settings",     path: "/recruiter/settings"       },
];

// ── Mock Data ──────────────────────────────────────────────────────
const INITIAL_APPLICATIONS = [
  { id: 1,  name: "Sarah Johnson",   avatar: "SJ", avatarColor: "bg-[#635BFF]", email: "sarah@email.com",   phone: "+1 415 555 0101", location: "San Francisco, CA", job: "Senior Frontend Developer", type: "Full-time", score: 92, status: "Shortlisted", date: "Feb 23, 2026",  exp: "5 yrs",  education: "BS Computer Science, MIT",       note: "Strong portfolio, great culture fit. Proceed to technical round.", resumeTag: "PDF",  source: "LinkedIn"  },
  { id: 2,  name: "Marcus Lee",      avatar: "ML", avatarColor: "bg-[#FF5A5F]", email: "marcus@email.com",  phone: "+1 212 555 0102", location: "New York, NY",        job: "Product Manager",           type: "Full-time", score: 88, status: "Reviewing",   date: "Feb 23, 2026",  exp: "4 yrs",  education: "MBA, Wharton",                   note: "",                                                               resumeTag: "PDF",  source: "Indeed"    },
  { id: 3,  name: "Aisha Patel",     avatar: "AP", avatarColor: "bg-[#14B8A6]", email: "aisha@email.com",   phone: "+1 650 555 0103", location: "Remote",              job: "Data Scientist",            type: "Full-time", score: 95, status: "Interview",   date: "Feb 22, 2026",  exp: "6 yrs",  education: "PhD Data Science, Stanford",     note: "Top candidate. Interview scheduled for Feb 24.",                 resumeTag: "PDF",  source: "Referral"  },
  { id: 4,  name: "Tom Nguyen",      avatar: "TN", avatarColor: "bg-[#F24E1E]", email: "tom@email.com",     phone: "+1 512 555 0104", location: "Austin, TX",          job: "DevOps Engineer",           type: "Full-time", score: 79, status: "Applied",     date: "Feb 22, 2026",  exp: "3 yrs",  education: "BS Information Systems, UT",     note: "",                                                               resumeTag: "DOCX", source: "LinkedIn"  },
  { id: 5,  name: "Lily Chen",       avatar: "LC", avatarColor: "bg-[#5E6AD2]", email: "lily@email.com",    phone: "+1 206 555 0105", location: "Seattle, WA",         job: "Senior Frontend Developer", type: "Full-time", score: 84, status: "Reviewing",   date: "Feb 21, 2026",  exp: "4 yrs",  education: "BS Software Engineering, UW",    note: "",                                                               resumeTag: "PDF",  source: "Direct"    },
  { id: 6,  name: "James Rivera",    avatar: "JR", avatarColor: "bg-[#0ea5e9]", email: "james@email.com",   phone: "+1 312 555 0106", location: "Chicago, IL",         job: "UX Designer",               type: "Full-time", score: 71, status: "Applied",     date: "Feb 21, 2026",  exp: "2 yrs",  education: "BFA Interaction Design, SAIC",   note: "",                                                               resumeTag: "PDF",  source: "Indeed"    },
  { id: 7,  name: "Carlos Reyes",    avatar: "CR", avatarColor: "bg-[#8B5CF6]", email: "carlos@email.com",  phone: "+1 415 555 0107", location: "San Francisco, CA",   job: "Senior Frontend Developer", type: "Full-time", score: 90, status: "Interview",   date: "Feb 20, 2026",  exp: "6 yrs",  education: "BS CS, UC Berkeley",             note: "Phone screen done. Strong communicator.",                        resumeTag: "PDF",  source: "Referral"  },
  { id: 8,  name: "Nina Suzuki",     avatar: "NS", avatarColor: "bg-[#F59E0B]", email: "nina@email.com",    phone: "+1 617 555 0108", location: "Boston, MA",          job: "Product Manager",           type: "Full-time", score: 85, status: "Shortlisted", date: "Feb 20, 2026",  exp: "5 yrs",  education: "MBA, MIT Sloan",                 note: "Impressive B2B background.",                                     resumeTag: "PDF",  source: "LinkedIn"  },
  { id: 9,  name: "Ben Wallace",     avatar: "BW", avatarColor: "bg-[#EF4444]", email: "ben@email.com",     phone: "+1 512 555 0109", location: "Austin, TX",          job: "DevOps Engineer",           type: "Full-time", score: 76, status: "Reviewing",   date: "Feb 19, 2026",  exp: "4 yrs",  education: "BS Computer Engineering, UT",    note: "",                                                               resumeTag: "DOCX", source: "Indeed"    },
  { id: 10, name: "Priya Nair",      avatar: "PN", avatarColor: "bg-[#10B981]", email: "priya@email.com",   phone: "+1 650 555 0110", location: "Remote",              job: "UX Designer",               type: "Full-time", score: 88, status: "Offer",       date: "Feb 18, 2026",  exp: "5 yrs",  education: "MFA Graphic Design, RCA",        note: "Offer extended. Awaiting response by Feb 25.",                   resumeTag: "PDF",  source: "Referral"  },
  { id: 11, name: "David Kim",       avatar: "DK", avatarColor: "bg-[#1E3A5F]", email: "david@email.com",   phone: "+1 206 555 0111", location: "Seattle, WA",         job: "Data Scientist",            type: "Full-time", score: 93, status: "Shortlisted", date: "Feb 18, 2026",  exp: "7 yrs",  education: "PhD ML, Carnegie Mellon",        note: "Exceptional ML background.",                                     resumeTag: "PDF",  source: "LinkedIn"  },
  { id: 12, name: "Sofia Martinez",  avatar: "SM", avatarColor: "bg-[#F43F5E]", email: "sofia@email.com",   phone: "+1 305 555 0112", location: "Miami, FL",           job: "Product Manager",           type: "Full-time", score: 68, status: "Rejected",    date: "Feb 17, 2026",  exp: "2 yrs",  education: "BA Business, FIU",               note: "Insufficient PM experience for this role.",                      resumeTag: "PDF",  source: "Indeed"    },
  { id: 13, name: "Ethan Brooks",    avatar: "EB", avatarColor: "bg-[#7C3AED]", email: "ethan@email.com",   phone: "+1 415 555 0113", location: "Remote",              job: "Backend Engineer (Node.js)", type: "Contract",  score: 87, status: "Interview",   date: "Feb 23, 2026",  exp: "5 yrs",  education: "BS CS, Georgia Tech",            note: "",                                                               resumeTag: "PDF",  source: "Direct"    },
  { id: 14, name: "Mia Thompson",    avatar: "MT", avatarColor: "bg-[#0284C7]", email: "mia@email.com",     phone: "+1 718 555 0114", location: "New York, NY",        job: "Senior Frontend Developer", type: "Full-time", score: 81, status: "Applied",     date: "Feb 23, 2026",  exp: "4 yrs",  education: "BS CS, NYU",                     note: "",                                                               resumeTag: "PDF",  source: "LinkedIn"  },
];

const ALL_JOBS   = ["All Jobs", "Senior Frontend Developer", "Product Manager", "Data Scientist", "DevOps Engineer", "UX Designer", "Backend Engineer (Node.js)"];
const ALL_STATUS = ["All Status", "Applied", "Reviewing", "Shortlisted", "Interview", "Offer", "Hired", "Rejected"];
const ALL_SCORE  = ["All Scores", "90–100 (Excellent)", "75–89 (Good)", "60–74 (Fair)", "< 60 (Low)"];
const SORT_OPTIONS = ["Newest", "Oldest", "Highest Score", "Lowest Score"];

const PIPELINE_STAGES = ["Applied", "Reviewing", "Shortlisted", "Interview", "Offer", "Hired", "Rejected"];

// ── Helpers ────────────────────────────────────────────────────────
const STATUS_STYLES = {
  Applied:     "bg-[#F4F6F9] text-[#6B7C93] border border-[#D8E2EE]",
  Reviewing:   "bg-[#EBF4FF] text-[#2E86DE] border border-[#2E86DE]/20",
  Shortlisted: "bg-purple-50 text-purple-600 border border-purple-200",
  Interview:   "bg-amber-50 text-amber-600 border border-amber-200",
  Offer:       "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Hired:       "bg-[#1E3A5F] text-white border border-[#1E3A5F]",
  Rejected:    "bg-red-50 text-red-500 border border-red-200",
};

const StatusBadge = ({ status, onClick, interactive }) => (
  <span
    onClick={onClick}
    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${STATUS_STYLES[status] || STATUS_STYLES.Applied} ${interactive ? "cursor-pointer hover:opacity-80 transition-opacity" : ""}`}>
    {status}
  </span>
);

const ScoreBar = ({ score }) => {
  const color = score >= 90 ? "bg-emerald-400" : score >= 75 ? "bg-[#2E86DE]" : score >= 60 ? "bg-amber-400" : "bg-red-400";
  const text  = score >= 90 ? "text-emerald-600" : score >= 75 ? "text-[#2E86DE]" : score >= 60 ? "text-amber-600" : "text-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="w-14 h-1.5 bg-[#F4F6F9] rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-bold ${text}`}>{score}</span>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
const RecruiterApplications = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav,   setActiveNav]   = useState("Applications");
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [toast,       setToast]       = useState(null);

  const [apps,          setApps]          = useState(INITIAL_APPLICATIONS);
  const [search,        setSearch]        = useState("");
  const [filterJob,     setFilterJob]     = useState("All Jobs");
  const [filterStatus,  setFilterStatus]  = useState("All Status");
  const [filterScore,   setFilterScore]   = useState("All Scores");
  const [sortBy,        setSortBy]        = useState("Newest");
  const [selectedIds,   setSelectedIds]   = useState([]);

  const [detailApp,     setDetailApp]     = useState(null);
  const [statusModal,   setStatusModal]   = useState(null); // app to change status
  const [noteModal,     setNoteModal]     = useState(null); // app to add note
  const [noteText,      setNoteText]      = useState("");
  const [deleteTarget,  setDeleteTarget]  = useState(null);
  const [bulkStatusModal, setBulkStatusModal] = useState(false);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const scoreInRange = (score, filter) => {
    if (filter === "All Scores")        return true;
    if (filter === "90–100 (Excellent)") return score >= 90;
    if (filter === "75–89 (Good)")       return score >= 75 && score < 90;
    if (filter === "60–74 (Fair)")       return score >= 60 && score < 75;
    if (filter === "< 60 (Low)")         return score < 60;
    return true;
  };

  const filtered = apps
    .filter((a) => {
      const q = search.toLowerCase();
      const matchQ = !q || a.name.toLowerCase().includes(q) || a.job.toLowerCase().includes(q) || a.email.toLowerCase().includes(q) || a.location.toLowerCase().includes(q);
      return matchQ
        && (filterJob    === "All Jobs"    || a.job === filterJob)
        && (filterStatus === "All Status"  || a.status === filterStatus)
        && scoreInRange(a.score, filterScore);
    })
    .sort((a, b) => {
      if (sortBy === "Oldest")        return a.id - b.id;
      if (sortBy === "Highest Score") return b.score - a.score;
      if (sortBy === "Lowest Score")  return a.score - b.score;
      return b.id - a.id;
    });

  const pipelineCounts = PIPELINE_STAGES.reduce((acc, s) => {
    acc[s] = apps.filter((a) => a.status === s).length;
    return acc;
  }, {});

  const toggleSelect = (id) => setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const toggleAll    = () => setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map((a) => a.id));

  const changeStatus = (app, newStatus) => {
    setApps((prev) => prev.map((a) => a.id === app.id ? { ...a, status: newStatus } : a));
    if (detailApp?.id === app.id) setDetailApp((d) => ({ ...d, status: newStatus }));
    setStatusModal(null);
    showToast(`Status updated to ${newStatus}.`);
  };

  const bulkChangeStatus = (newStatus) => {
    setApps((prev) => prev.map((a) => selectedIds.includes(a.id) ? { ...a, status: newStatus } : a));
    if (detailApp && selectedIds.includes(detailApp.id)) setDetailApp((d) => ({ ...d, status: newStatus }));
    setBulkStatusModal(false);
    showToast(`${selectedIds.length} applications moved to ${newStatus}.`);
    setSelectedIds([]);
  };

  const saveNote = () => {
    setApps((prev) => prev.map((a) => a.id === noteModal.id ? { ...a, note: noteText } : a));
    if (detailApp?.id === noteModal.id) setDetailApp((d) => ({ ...d, note: noteText }));
    setNoteModal(null);
    showToast("Note saved.");
  };

  const confirmDelete = () => {
    setApps((prev) => prev.filter((a) => a.id !== deleteTarget.id));
    if (detailApp?.id === deleteTarget.id) setDetailApp(null);
    setDeleteTarget(null);
    setSelectedIds((prev) => prev.filter((x) => x !== deleteTarget.id));
    showToast("Application removed.");
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-[#1E3A5F] flex">

      {/* ══ SIDEBAR ══════════════════════════════════════════════════ */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} bg-linear-to-b from-[#1E3A5F] to-[#0f2240] shrink-0 flex flex-col transition-all duration-300 z-20 min-h-screen`}>
        <div className="h-16 flex items-center px-4 border-b border-white/10 gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-[#2E86DE] rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.99 16.54 1.5 14.72 1.5c-1.22 0-2.3.72-2.97 1.8L12 4.35l-.75-1.05C10.58 2.22 9.5 1.5 8.28 1.5 6.46 1.5 5 2.99 5 4.65c0 .47.11.91.18 1.35H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
            </svg>
          </div>
          {sidebarOpen && <span className="text-white font-bold text-sm tracking-wide whitespace-nowrap">TalentBridge</span>}
        </div>

        {sidebarOpen && (
          <div className="mx-3 mt-4 mb-2 px-3 py-2 bg-white/10 rounded-xl">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#2E86DE] rounded-md flex items-center justify-center text-white text-xs font-bold shrink-0">S</div>
              <div className="min-w-0">
                <div className="text-white text-[11px] font-semibold truncate">Stripe Inc.</div>
                <div className="text-white/40 text-[9px]">Recruiter Portal</div>
              </div>
            </div>
          </div>
        )}

        <nav className="flex-1 py-3 space-y-1 px-2">
          {SIDEBAR_ITEMS.map(({ icon, label, badge, path }) => (
            <button key={label} onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
                ${activeNav === label ? "bg-[#2E86DE] text-white shadow-lg shadow-[#2E86DE]/30" : "text-white/50 hover:bg-white/10 hover:text-white"}`}>
              <span className="text-base shrink-0">{icon}</span>
              {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap flex-1 text-left">{label}</span>}
              {sidebarOpen && badge && (
                <span className="w-5 h-5 bg-white/20 text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0">{badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className={`p-3 border-t border-white/10 ${sidebarOpen ? "flex items-center gap-3" : "flex justify-center"}`}>
          <div className="w-8 h-8 bg-[#2E86DE] rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">RC</div>
          {sidebarOpen && (
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">Rachel Chen</div>
              <div className="text-white/40 text-[10px] truncate">Senior Recruiter</div>
            </div>
          )}
        </div>
      </aside>

      {/* ══ MAIN ═════════════════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* ── Top Bar ── */}
        <header className="h-16 bg-white border-b border-[#D8E2EE] flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-[#6B7C93] hover:text-[#1E3A5F] transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#6B7C93]">Recruiter</span>
              <svg className="w-3.5 h-3.5 text-[#D8E2EE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              <span className="font-semibold text-[#1E3A5F]">Applications</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-[#F4F6F9] border border-[#D8E2EE] rounded-xl px-3 py-2 w-52">
              <svg className="w-4 h-4 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search candidates…" className="bg-transparent outline-none text-sm text-[#1E3A5F] placeholder-[#aab8cb] w-full" />
            </div>
            <button onClick={() => showToast("Report exported.")}
              className="flex items-center gap-2 bg-[#1E3A5F] hover:bg-[#162d4a] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-md hover:-translate-y-0.5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export
            </button>
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center">7</span>
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-72 bg-white border border-[#D8E2EE] rounded-2xl shadow-xl shadow-black/10 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#D8E2EE] flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1E3A5F]">Notifications</span>
                    <span className="text-xs text-[#2E86DE] font-medium cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  {[
                    { icon: "📋", text: "6 new applications for Frontend Dev",  time: "5m ago",  color: "bg-[#EBF4FF]" },
                    { icon: "📅", text: "Interview reminder: Aisha @ 10:00 AM", time: "30m ago", color: "bg-emerald-50" },
                    { icon: "💬", text: "New message from Carlos Reyes",          time: "1h ago",  color: "bg-purple-50"  },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-[#F4F6F9] cursor-pointer border-b border-[#F4F6F9] last:border-0">
                      <div className={`w-8 h-8 ${n.color} rounded-lg flex items-center justify-center shrink-0 text-sm`}>{n.icon}</div>
                      <div>
                        <p className="text-xs text-[#1E3A5F] leading-snug">{n.text}</p>
                        <p className="text-[10px] text-[#6B7C93] mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="w-9 h-9 bg-[#2E86DE] rounded-xl flex items-center justify-center text-white text-xs font-bold cursor-pointer">RC</div>
          </div>
        </header>

        {/* ── Content ── */}
        <main className="flex-1 p-6 overflow-y-auto">

          {/* Toast */}
          {toast && (
            <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold transition-all duration-300 ${toast.type === "error" ? "bg-red-500 text-white" : "bg-emerald-500 text-white"}`}>
              {toast.type === "error" ? "✕" : "✓"} {toast.msg}
            </div>
          )}

          {/* Page header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#1E3A5F]">Applications</h1>
              <p className="text-[#6B7C93] text-sm mt-0.5">Review, score, and manage all candidate applications.</p>
            </div>
          </div>

          {/* ── Pipeline Bar ── */}
          <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5 mb-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-[#1E3A5F]">Application Pipeline</h2>
                <p className="text-xs text-[#6B7C93] mt-0.5">{apps.length} total candidates across all stages</p>
              </div>
              <button onClick={() => setFilterStatus("All Status")} className="text-xs text-[#2E86DE] font-semibold hover:underline">Clear filter</button>
            </div>
            <div className="flex items-stretch gap-1">
              {PIPELINE_STAGES.map((stage, i) => {
                const count = pipelineCounts[stage] || 0;
                const colors = {
                  Applied:     { bg: "bg-[#D8E2EE]",   text: "text-[#6B7C93]",  activeBg: "bg-[#1E3A5F]",   activeText: "text-white" },
                  Reviewing:   { bg: "bg-amber-100",     text: "text-amber-700",  activeBg: "bg-amber-500",   activeText: "text-white" },
                  Shortlisted: { bg: "bg-purple-100",    text: "text-purple-700", activeBg: "bg-purple-500",  activeText: "text-white" },
                  Interview:   { bg: "bg-[#EBF4FF]",    text: "text-[#2E86DE]",  activeBg: "bg-[#2E86DE]",   activeText: "text-white" },
                  Offer:       { bg: "bg-emerald-100",   text: "text-emerald-700",activeBg: "bg-emerald-500", activeText: "text-white" },
                  Hired:       { bg: "bg-[#EBF4FF]",    text: "text-[#1E3A5F]",  activeBg: "bg-[#1E3A5F]",   activeText: "text-white" },
                  Rejected:    { bg: "bg-red-50",        text: "text-red-500",    activeBg: "bg-red-500",     activeText: "text-white" },
                };
                const c = colors[stage];
                const isActive = filterStatus === stage;
                return (
                  <button key={stage} onClick={() => setFilterStatus(isActive ? "All Status" : stage)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all hover:opacity-90 ${isActive ? `${c.activeBg} ${c.activeText}` : `${c.bg} ${c.text}`}`}>
                    <span className="text-lg font-bold leading-none">{count}</span>
                    <span className="text-[9px] font-semibold whitespace-nowrap">{stage}</span>
                    {i < PIPELINE_STAGES.length - 1 && (
                      <div className="hidden" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Filter bar ── */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex md:hidden items-center gap-2 bg-white border border-[#D8E2EE] rounded-xl px-3 py-2 flex-1 min-w-48">
              <svg className="w-4 h-4 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search…" className="bg-transparent outline-none text-sm w-full" />
            </div>

            <select value={filterJob} onChange={(e) => setFilterJob(e.target.value)}
              className="bg-white border border-[#D8E2EE] rounded-xl px-3 py-2 text-sm text-[#1E3A5F] outline-none cursor-pointer">
              {ALL_JOBS.map((j) => <option key={j}>{j}</option>)}
            </select>

            <select value={filterScore} onChange={(e) => setFilterScore(e.target.value)}
              className="bg-white border border-[#D8E2EE] rounded-xl px-3 py-2 text-sm text-[#1E3A5F] outline-none cursor-pointer">
              {ALL_SCORE.map((s) => <option key={s}>{s}</option>)}
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#D8E2EE] rounded-xl px-3 py-2 text-sm text-[#1E3A5F] outline-none cursor-pointer">
              {SORT_OPTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>

            <span className="text-xs text-[#6B7C93] ml-auto">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>

            {/* Bulk actions */}
            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#EBF4FF] border border-[#2E86DE]/20 rounded-xl">
                <span className="text-xs font-bold text-[#2E86DE]">{selectedIds.length} selected</span>
                <button onClick={() => setBulkStatusModal(true)} className="text-xs font-semibold text-[#2E86DE] hover:underline">Move to…</button>
                <button onClick={() => setSelectedIds([])} className="text-xs text-[#6B7C93] hover:text-red-500 transition-colors">✕</button>
              </div>
            )}
          </div>

          {/* ── Table + Detail Panel ── */}
          <div className={`flex gap-5 ${detailApp ? "xl:flex-row" : ""}`}>
            <div className="flex-1 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden min-w-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F4F6F9] bg-[#F4F6F9]/60">
                      <th className="px-4 py-3 w-8">
                        <input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0} onChange={toggleAll}
                          className="w-3.5 h-3.5 rounded accent-[#2E86DE] cursor-pointer" />
                      </th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Candidate</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden lg:table-cell">Job</th>
                      <th className="px-4 py-3 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden md:table-cell">Score</th>
                      <th className="px-4 py-3 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden xl:table-cell">Source</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden md:table-cell">Applied</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {filtered.length === 0 ? (
                      <tr><td colSpan={8} className="px-5 py-16 text-center text-sm text-[#6B7C93]">No applications match your filters.</td></tr>
                    ) : filtered.map((a) => (
                      <tr key={a.id} onClick={() => setDetailApp(detailApp?.id === a.id ? null : a)}
                        className={`hover:bg-[#F4F6F9]/60 transition-colors cursor-pointer group ${detailApp?.id === a.id ? "bg-[#EBF4FF]/30" : ""}`}>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={selectedIds.includes(a.id)} onChange={() => toggleSelect(a.id)}
                            className="w-3.5 h-3.5 rounded accent-[#2E86DE] cursor-pointer" />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${a.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>{a.avatar}</div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1E3A5F] text-sm truncate">{a.name}</div>
                              <div className="text-[10px] text-[#6B7C93] truncate">{a.exp} · {a.location}</div>
                            </div>
                            {a.note && <span className="text-amber-400 text-xs shrink-0" title="Has note">📝</span>}
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <div className="text-xs font-medium text-[#1E3A5F] truncate max-w-[160px]">{a.job}</div>
                          <div className="text-[10px] text-[#6B7C93]">{a.type}</div>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <div className="flex justify-center"><ScoreBar score={a.score} /></div>
                        </td>
                        <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <StatusBadge status={a.status} interactive onClick={() => { setStatusModal(a); }} />
                        </td>
                        <td className="px-4 py-3 text-center hidden xl:table-cell">
                          <span className="text-[10px] text-[#6B7C93] bg-[#F4F6F9] px-2 py-0.5 rounded-lg">{a.source}</span>
                        </td>
                        <td className="px-4 py-3 text-right text-xs text-[#6B7C93] hidden md:table-cell whitespace-nowrap">{a.date}</td>
                        <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setNoteText(a.note || ""); setNoteModal(a); }}
                              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${a.note ? "bg-amber-50 text-amber-500 hover:bg-amber-500 hover:text-white" : "bg-[#F4F6F9] text-[#6B7C93] hover:bg-[#2E86DE] hover:text-white"}`} title="Add note">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                                <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                              </svg>
                            </button>
                            <button onClick={() => { setStatusModal(a); }}
                              className="w-7 h-7 bg-[#EBF4FF] hover:bg-[#2E86DE] text-[#2E86DE] hover:text-white rounded-lg flex items-center justify-center transition-all" title="Change status">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
                                <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
                              </svg>
                            </button>
                            <button onClick={() => showToast(`Scheduling interview with ${a.name}…`)}
                              className="w-7 h-7 bg-emerald-50 hover:bg-emerald-500 text-emerald-600 hover:text-white rounded-lg flex items-center justify-center transition-all" title="Schedule interview">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                              </svg>
                            </button>
                            <button onClick={() => setDeleteTarget(a)}
                              className="w-7 h-7 bg-red-50 hover:bg-red-500 text-red-400 hover:text-white rounded-lg flex items-center justify-center transition-all" title="Remove">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ══ DETAIL PANEL ══════════════════════════════════════ */}
            {detailApp && (
              <div className="w-80 shrink-0 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden self-start sticky top-24">
                <div className="px-5 py-4 border-b border-[#D8E2EE] flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1E3A5F]">Candidate Profile</span>
                  <button onClick={() => setDetailApp(null)} className="w-7 h-7 bg-[#F4F6F9] hover:bg-[#D8E2EE] rounded-lg flex items-center justify-center text-[#6B7C93] transition-all">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </button>
                </div>
                <div className="p-5 space-y-4">
                  {/* Avatar + name */}
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className={`w-14 h-14 ${detailApp.avatarColor} rounded-full flex items-center justify-center text-white text-xl font-bold`}>{detailApp.avatar}</div>
                    <div>
                      <div className="font-bold text-[#1E3A5F] text-base">{detailApp.name}</div>
                      <div className="text-xs text-[#6B7C93]">{detailApp.education}</div>
                    </div>
                    <StatusBadge status={detailApp.status} />
                  </div>

                  {/* Score */}
                  <div className="bg-[#F4F6F9] rounded-xl p-4 text-center">
                    <div className={`text-3xl font-bold ${detailApp.score >= 90 ? "text-emerald-500" : detailApp.score >= 75 ? "text-[#2E86DE]" : detailApp.score >= 60 ? "text-amber-500" : "text-red-500"}`}>{detailApp.score}</div>
                    <div className="text-[10px] text-[#6B7C93] mt-0.5">Match Score</div>
                    <div className="w-full h-2 bg-white rounded-full mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${detailApp.score >= 90 ? "bg-emerald-400" : detailApp.score >= 75 ? "bg-[#2E86DE]" : detailApp.score >= 60 ? "bg-amber-400" : "bg-red-400"}`} style={{ width: `${detailApp.score}%` }} />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { icon: "📍", label: "Location",  value: detailApp.location  },
                      { icon: "💼", label: "Experience", value: detailApp.exp       },
                      { icon: "📅", label: "Applied",    value: detailApp.date      },
                      { icon: "🔗", label: "Source",     value: detailApp.source    },
                    ].map(({ icon, label, value }) => (
                      <div key={label} className="bg-[#F4F6F9] rounded-xl p-3">
                        <div className="text-[10px] text-[#6B7C93] mb-0.5">{icon} {label}</div>
                        <div className="text-xs font-semibold text-[#1E3A5F] truncate">{value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Contact */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#6B7C93]">
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                      <span className="truncate">{detailApp.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#6B7C93]">
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.95 12a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.83 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.99-.99a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                      <span>{detailApp.phone}</span>
                    </div>
                  </div>

                  {/* Applied job */}
                  <div className="bg-[#EBF4FF] rounded-xl p-3">
                    <div className="text-[10px] text-[#6B7C93] mb-0.5">Applied for</div>
                    <div className="text-xs font-bold text-[#1E3A5F]">{detailApp.job}</div>
                    <div className="text-[10px] text-[#6B7C93]">{detailApp.type}</div>
                  </div>

                  {/* Note */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#1E3A5F]">Recruiter Note</span>
                      <button onClick={() => { setNoteText(detailApp.note || ""); setNoteModal(detailApp); }} className="text-[10px] text-[#2E86DE] font-semibold hover:underline">
                        {detailApp.note ? "Edit" : "+ Add"}
                      </button>
                    </div>
                    {detailApp.note
                      ? <p className="text-xs text-[#6B7C93] bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5 leading-relaxed">{detailApp.note}</p>
                      : <p className="text-xs text-[#aab8cb] italic">No note yet.</p>
                    }
                  </div>

                  {/* Quick actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => { setStatusModal(detailApp); }}
                      className="py-2.5 text-xs font-semibold bg-[#EBF4FF] text-[#2E86DE] hover:bg-[#2E86DE] hover:text-white rounded-xl transition-all">
                      Change Status
                    </button>
                    <button onClick={() => showToast(`Scheduling interview with ${detailApp.name}…`)}
                      className="py-2.5 text-xs font-semibold bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl transition-all">
                      Schedule
                    </button>
                    <button onClick={() => showToast("Opening resume…")}
                      className="py-2.5 text-xs font-semibold bg-[#F4F6F9] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white rounded-xl transition-all col-span-2">
                      📄 View Resume ({detailApp.resumeTag})
                    </button>
                    <button onClick={() => showToast(`Messaging ${detailApp.name}…`)}
                      className="py-2.5 text-xs font-semibold bg-purple-50 text-purple-600 hover:bg-purple-500 hover:text-white rounded-xl transition-all">
                      Message
                    </button>
                    <button onClick={() => setDeleteTarget(detailApp)}
                      className="py-2.5 text-xs font-semibold bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all border border-red-100">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* ── Footer ── */}
        <footer className="bg-white border-t border-[#D8E2EE] px-6 py-4 flex items-center justify-between text-xs text-[#6B7C93]">
          <span>© 2026 TalentBridge · Recruiter Portal · All rights reserved</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#2E86DE] transition-colors">Help</a>
            <a href="#" className="hover:text-[#2E86DE] transition-colors">Privacy</a>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
              All systems operational
            </span>
          </div>
        </footer>
      </div>

      {/* ══ STATUS CHANGE MODAL ══════════════════════════════════════ */}
      {statusModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setStatusModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#1E3A5F]">Move to Stage</h3>
              <button onClick={() => setStatusModal(null)} className="w-7 h-7 bg-[#F4F6F9] hover:bg-[#D8E2EE] rounded-lg flex items-center justify-center text-[#6B7C93] transition-all">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <p className="text-xs text-[#6B7C93] mb-4">
              Updating status for <span className="font-semibold text-[#1E3A5F]">{statusModal.name}</span>
            </p>
            <div className="space-y-2">
              {PIPELINE_STAGES.map((stage) => (
                <button key={stage} onClick={() => changeStatus(statusModal, stage)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all border
                    ${statusModal.status === stage
                      ? "bg-[#2E86DE] text-white border-[#2E86DE] shadow-md shadow-[#2E86DE]/20"
                      : "bg-[#F4F6F9] text-[#1E3A5F] border-transparent hover:border-[#D8E2EE] hover:bg-white"}`}>
                  <span>{stage}</span>
                  {statusModal.status === stage && (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ BULK STATUS MODAL ════════════════════════════════════════ */}
      {bulkStatusModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setBulkStatusModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-sm font-bold text-[#1E3A5F] mb-1">Bulk Move to Stage</h3>
            <p className="text-xs text-[#6B7C93] mb-4">Move <span className="font-semibold text-[#2E86DE]">{selectedIds.length} selected</span> applications to:</p>
            <div className="space-y-2">
              {PIPELINE_STAGES.map((stage) => (
                <button key={stage} onClick={() => bulkChangeStatus(stage)}
                  className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-[#F4F6F9] text-[#1E3A5F] hover:bg-[#2E86DE] hover:text-white transition-all text-left">
                  {stage}
                </button>
              ))}
            </div>
            <button onClick={() => setBulkStatusModal(false)} className="mt-3 w-full border border-[#D8E2EE] text-[#6B7C93] hover:bg-[#F4F6F9] text-sm font-semibold py-2.5 rounded-xl transition-all">Cancel</button>
          </div>
        </div>
      )}

      {/* ══ NOTE MODAL ═══════════════════════════════════════════════ */}
      {noteModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setNoteModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#1E3A5F]">Recruiter Note</h3>
                <p className="text-xs text-[#6B7C93] mt-0.5">For {noteModal.name} — {noteModal.job}</p>
              </div>
              <button onClick={() => setNoteModal(null)} className="w-7 h-7 bg-[#F4F6F9] hover:bg-[#D8E2EE] rounded-lg flex items-center justify-center text-[#6B7C93] transition-all">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={5}
              placeholder="Add your observations, feedback, or next steps…"
              className="w-full border border-[#D8E2EE] rounded-xl px-4 py-3 text-sm text-[#1E3A5F] placeholder-[#aab8cb] outline-none focus:border-[#2E86DE] transition-colors resize-none mb-4" />
            <div className="flex gap-3">
              <button onClick={() => setNoteModal(null)} className="flex-1 border border-[#D8E2EE] text-[#6B7C93] hover:bg-[#F4F6F9] text-sm font-semibold py-2.5 rounded-xl transition-all">Cancel</button>
              <button onClick={saveNote} className="flex-1 bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold py-2.5 rounded-xl transition-all shadow-md shadow-[#2E86DE]/20">Save Note</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ DELETE MODAL ═════════════════════════════════════════════ */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-[#1E3A5F] text-center mb-2">Remove Application?</h3>
            <p className="text-sm text-[#6B7C93] text-center mb-6">
              <span className="font-semibold text-[#1E3A5F]">{deleteTarget.name}'s</span> application for <span className="font-semibold text-[#1E3A5F]">{deleteTarget.job}</span> will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 border border-[#D8E2EE] text-[#6B7C93] hover:bg-[#F4F6F9] text-sm font-semibold py-2.5 rounded-xl transition-all">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-all shadow-md shadow-red-500/20">Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterApplications;
