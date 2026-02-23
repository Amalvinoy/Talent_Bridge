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
const STATS = [
  { label: "Active Jobs",        value: "8",     change: "+2 this month", positive: true,  icon: "💼", color: "bg-[#EBF4FF] text-[#2E86DE]"   },
  { label: "Total Applications", value: "214",   change: "+31 this week",  positive: true,  icon: "📋", color: "bg-purple-50 text-purple-600"   },
  { label: "Interviews Today",   value: "5",     change: "2 pending",      positive: true,  icon: "📅", color: "bg-emerald-50 text-emerald-600" },
  { label: "Hires This Month",   value: "3",     change: "+1 vs last",     positive: true,  icon: "🎯", color: "bg-amber-50 text-amber-600"     },
];

const MY_JOBS = [
  { id: 1, title: "Senior Frontend Developer", logo: "S", logoColor: "bg-[#635BFF]", applications: 48, new: 6,  status: "Active", posted: "2d ago",  deadline: "Mar 10",  views: 1240 },
  { id: 2, title: "Product Manager",           logo: "N", logoColor: "bg-[#000000]", applications: 34, new: 3,  status: "Active", posted: "5d ago",  deadline: "Mar 15",  views: 890  },
  { id: 3, title: "Data Scientist",            logo: "A", logoColor: "bg-[#FF5A5F]", applications: 61, new: 11, status: "Active", posted: "1w ago",  deadline: "Mar 5",   views: 1580 },
  { id: 4, title: "UX Designer",               logo: "F", logoColor: "bg-[#F24E1E]", applications: 27, new: 0,  status: "Paused", posted: "1w ago",  deadline: "Mar 20",  views: 740  },
  { id: 5, title: "DevOps Engineer",           logo: "V", logoColor: "bg-[#5E6AD2]", applications: 19, new: 2,  status: "Active", posted: "2w ago",  deadline: "Feb 28",  views: 620  },
];

const RECENT_APPLICATIONS = [
  { id: 1, name: "Sarah Johnson",  avatar: "SJ", avatarColor: "bg-[#635BFF]", job: "Senior Frontend Dev", score: 92, status: "Shortlisted", date: "Today, 9:14am",  exp: "5 yrs",  location: "San Francisco, CA" },
  { id: 2, name: "Marcus Lee",     avatar: "ML", avatarColor: "bg-[#FF5A5F]", job: "Product Manager",      score: 88, status: "Reviewing",   date: "Today, 8:02am",  exp: "4 yrs",  location: "New York, NY"      },
  { id: 3, name: "Aisha Patel",    avatar: "AP", avatarColor: "bg-[#14B8A6]", job: "Data Scientist",       score: 95, status: "Interview",   date: "Yesterday",      exp: "6 yrs",  location: "Remote"            },
  { id: 4, name: "Tom Nguyen",     avatar: "TN", avatarColor: "bg-[#F24E1E]", job: "DevOps Engineer",      score: 79, status: "Applied",     date: "Yesterday",      exp: "3 yrs",  location: "Austin, TX"        },
  { id: 5, name: "Lily Chen",      avatar: "LC", avatarColor: "bg-[#5E6AD2]", job: "Senior Frontend Dev",  score: 84, status: "Reviewing",   date: "Feb 21",         exp: "4 yrs",  location: "Seattle, WA"       },
  { id: 6, name: "James Rivera",   avatar: "JR", avatarColor: "bg-[#0ea5e9]", job: "UX Designer",          score: 71, status: "Applied",     date: "Feb 21",         exp: "2 yrs",  location: "Chicago, IL"       },
];

const INTERVIEWS_TODAY = [
  { id: 1, name: "Aisha Patel",   avatar: "AP", avatarColor: "bg-[#14B8A6]", job: "Data Scientist",      time: "10:00 AM", duration: "45 min", type: "Video Call",  link: "https://meet.google.com", status: "Upcoming"  },
  { id: 2, name: "Carlos Reyes",  avatar: "CR", avatarColor: "bg-[#8B5CF6]", job: "Senior Frontend Dev", time: "11:30 AM", duration: "1 hr",   type: "Phone Screen", link: null,                     status: "Upcoming"  },
  { id: 3, name: "Nina Suzuki",   avatar: "NS", avatarColor: "bg-[#F59E0B]", job: "Product Manager",     time: "2:00 PM",  duration: "1 hr",   type: "Video Call",  link: "https://zoom.us",         status: "Upcoming"  },
  { id: 4, name: "Ben Wallace",   avatar: "BW", avatarColor: "bg-[#EF4444]", job: "DevOps Engineer",     time: "3:30 PM",  duration: "30 min", type: "Video Call",  link: "https://meet.google.com", status: "Upcoming"  },
  { id: 5, name: "Priya Nair",    avatar: "PN", avatarColor: "bg-[#10B981]", job: "UX Designer",         time: "4:30 PM",  duration: "45 min", type: "In-Person",   link: null,                     status: "Upcoming"  },
];

const PIPELINE = [
  { stage: "Applied",     count: 214, color: "#D8E2EE",  textColor: "#6B7C93"  },
  { stage: "Reviewing",   count: 86,  color: "#F59E0B",  textColor: "#92400e"  },
  { stage: "Shortlisted", count: 31,  color: "#8B5CF6",  textColor: "#5b21b6"  },
  { stage: "Interview",   count: 18,  color: "#2E86DE",  textColor: "#1e40af"  },
  { stage: "Offer",       count: 7,   color: "#10B981",  textColor: "#065f46"  },
  { stage: "Hired",       count: 3,   color: "#1E3A5F",  textColor: "#ffffff"  },
];

const ACTIVITY = [
  { icon: "📋", text: "New application: Sarah Johnson → Frontend Dev",   time: "5m ago",  color: "bg-[#EBF4FF]"  },
  { icon: "✅", text: "Interview confirmed: Aisha Patel @ 10:00 AM",     time: "18m ago", color: "bg-emerald-50"  },
  { icon: "⭐", text: "Marcus Lee moved to Shortlisted",                  time: "42m ago", color: "bg-purple-50"   },
  { icon: "💬", text: "New message from Lily Chen",                       time: "1h ago",  color: "bg-[#EBF4FF]"  },
  { icon: "📋", text: "3 new applications for Data Scientist",            time: "2h ago",  color: "bg-purple-50"   },
  { icon: "📅", text: "Interview rescheduled: Tom Nguyen → Feb 25",      time: "3h ago",  color: "bg-amber-50"    },
  { icon: "💼", text: "Job post views +18% this week (Frontend Dev)",     time: "5h ago",  color: "bg-emerald-50"  },
];

// ── Helpers ────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const styles = {
    Applied:     "bg-[#F4F6F9] text-[#6B7C93] border border-[#D8E2EE]",
    Reviewing:   "bg-[#EBF4FF] text-[#2E86DE] border border-[#2E86DE]/20",
    Shortlisted: "bg-purple-50 text-purple-600 border border-purple-200",
    Interview:   "bg-amber-50 text-amber-600 border border-amber-200",
    Offer:       "bg-[#EBF4FF] text-[#1E3A5F] border border-[#1E3A5F]/20",
    Hired:       "bg-emerald-50 text-emerald-600 border border-emerald-200",
    Rejected:    "bg-red-50 text-red-500 border border-red-200",
    Active:      "bg-emerald-50 text-emerald-600 border border-emerald-200",
    Paused:      "bg-amber-50 text-amber-600 border border-amber-200",
  };
  return (
    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${styles[status] || styles.Applied}`}>
      {status}
    </span>
  );
};

const ScoreBar = ({ score }) => {
  const color = score >= 90 ? "bg-emerald-400" : score >= 75 ? "bg-[#2E86DE]" : score >= 60 ? "bg-amber-400" : "bg-red-400";
  const text  = score >= 90 ? "text-emerald-600" : score >= 75 ? "text-[#2E86DE]" : score >= 60 ? "text-amber-600" : "text-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-[#F4F6F9] rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-bold ${text}`}>{score}</span>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav]     = useState("Dashboard");
  const [notifOpen, setNotifOpen]     = useState(false);
  const [toast, setToast]             = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const maxPipeline = PIPELINE[0].count;

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-[#1E3A5F] flex">

      {/* ══ SIDEBAR ══════════════════════════════════════════════════ */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} bg-linear-to-b from-[#1E3A5F] to-[#0f2240] shrink-0 flex flex-col transition-all duration-300 z-20 min-h-screen`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-white/10 gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-[#2E86DE] rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.99 16.54 1.5 14.72 1.5c-1.22 0-2.3.72-2.97 1.8L12 4.35l-.75-1.05C10.58 2.22 9.5 1.5 8.28 1.5 6.46 1.5 5 2.99 5 4.65c0 .47.11.91.18 1.35H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
            </svg>
          </div>
          {sidebarOpen && <span className="text-white font-bold text-sm tracking-wide whitespace-nowrap">TalentBridge</span>}
        </div>

        {/* Company badge */}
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

        {/* Nav */}
        <nav className="flex-1 py-3 space-y-1 px-2">
          {SIDEBAR_ITEMS.map(({ icon, label, badge, path }) => (
            <button key={label} onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
                ${activeNav === label ? "bg-[#2E86DE] text-white shadow-lg shadow-[#2E86DE]/30" : "text-white/50 hover:bg-white/10 hover:text-white"}`}>
              <span className="text-base shrink-0">{icon}</span>
              {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap flex-1 text-left">{label}</span>}
              {sidebarOpen && badge && (
                <span className="w-5 h-5 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0
                  group-[.active]:bg-white group-[.active]:text-[#2E86DE]">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Profile */}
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
              <span className="font-semibold text-[#1E3A5F]">Dashboard</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-[#F4F6F9] border border-[#D8E2EE] rounded-xl px-3 py-2 w-52">
              <svg className="w-4 h-4 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="Search candidates…" className="bg-transparent outline-none text-sm text-[#1E3A5F] placeholder-[#aab8cb] w-full" />
            </div>

            {/* Post Job CTA */}
            <button onClick={() => showToast("Redirecting to post a job…")}
              className="hidden sm:flex items-center gap-2 bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-[#2E86DE]/20 hover:-translate-y-0.5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Post a Job
            </button>

            {/* Notifications */}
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
                    { icon: "📋", text: "Sarah Johnson applied for Frontend Dev",     time: "5m ago",  color: "bg-[#EBF4FF]" },
                    { icon: "📅", text: "Interview reminder: Aisha @ 10:00 AM",       time: "30m ago", color: "bg-emerald-50" },
                    { icon: "💬", text: "New message from Lily Chen",                  time: "1h ago",  color: "bg-purple-50"  },
                    { icon: "🎯", text: "Data Scientist role hit 60 applications",     time: "2h ago",  color: "bg-amber-50"   },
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
            <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold transition-all duration-300 ${toast.type === "success" ? "bg-emerald-500 text-white" : "bg-red-500 text-white"}`}>
              {toast.type === "success" ? "✓" : "✕"} {toast.msg}
            </div>
          )}

          {/* Page header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#1E3A5F]">Good morning, Rachel 👋</h1>
              <p className="text-[#6B7C93] text-sm mt-0.5">You have <span className="font-semibold text-[#2E86DE]">5 interviews</span> today and <span className="font-semibold text-[#1E3A5F]">31 new applications</span> to review.</p>
            </div>
            <div className="text-xs text-[#6B7C93] bg-white border border-[#D8E2EE] rounded-xl px-4 py-2.5 font-medium">
              📅 Monday, February 23, 2026
            </div>
          </div>

          {/* ── KPI Cards ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {STATS.map(({ label, value, change, positive, icon, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-[#D8E2EE] p-5 hover:shadow-md hover:shadow-[#2E86DE]/5 transition-all">
                <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-lg mb-3`}>{icon}</div>
                <div className="text-2xl font-bold text-[#1E3A5F]">{value}</div>
                <div className="text-xs text-[#6B7C93] mt-0.5">{label}</div>
                <div className={`flex items-center gap-1 text-[11px] font-semibold mt-2 ${positive ? "text-emerald-600" : "text-red-500"}`}>
                  {positive ? "▲" : "▼"} {change}
                </div>
              </div>
            ))}
          </div>

          {/* ── Candidate Pipeline ── */}
          <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5 mb-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm font-bold text-[#1E3A5F]">Candidate Pipeline</h2>
                <p className="text-xs text-[#6B7C93] mt-0.5">All active jobs combined</p>
              </div>
              <span className="text-xs text-[#2E86DE] font-semibold cursor-pointer hover:underline">View details</span>
            </div>
            <div className="flex items-end gap-2">
              {PIPELINE.map(({ stage, count, color, textColor }, i) => (
                <div key={stage} className="flex-1 flex flex-col items-center gap-2">
                  {/* Funnel connector */}
                  <div className={`text-xs font-bold px-1 py-0.5 rounded-lg text-center`} style={{ color }}>
                    {count}
                  </div>
                  <div className="w-full rounded-t-xl transition-all duration-700 relative group cursor-pointer hover:opacity-80"
                    style={{ height: `${(count / maxPipeline) * 80 + 16}px`, backgroundColor: color }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1E3A5F] text-white text-[9px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      {count} candidates
                    </div>
                  </div>
                  <span className="text-[10px] text-[#6B7C93] font-medium text-center">{stage}</span>
                  {i < PIPELINE.length - 1 && (
                    <svg className="absolute hidden" viewBox="0 0 8 8"><path d="M0 4 L4 0 L8 4" /></svg>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── 2-col: Recent Applications + Today's Interviews ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

            {/* Recent Applications */}
            <div className="xl:col-span-2 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#D8E2EE] flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#1E3A5F]">Recent Applications</h2>
                  <p className="text-xs text-[#6B7C93] mt-0.5">Latest candidates across all jobs</p>
                </div>
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline">View all 214</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F4F6F9] bg-[#F4F6F9]/60">
                      <th className="px-5 py-2.5 text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Candidate</th>
                      <th className="px-5 py-2.5 text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden md:table-cell">Job</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Score</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Status</th>
                      <th className="px-5 py-2.5 text-right text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Applied</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {RECENT_APPLICATIONS.map((a) => (
                      <tr key={a.id} className="hover:bg-[#F4F6F9]/60 transition-colors cursor-pointer group">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${a.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>{a.avatar}</div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1E3A5F] text-sm truncate">{a.name}</div>
                              <div className="text-[10px] text-[#6B7C93]">{a.exp} exp · {a.location}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 hidden md:table-cell">
                          <span className="text-xs text-[#6B7C93]">{a.job}</span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex justify-center">
                            <ScoreBar score={a.score} />
                          </div>
                        </td>
                        <td className="px-5 py-3 text-center">
                          <StatusBadge status={a.status} />
                        </td>
                        <td className="px-5 py-3 text-right text-xs text-[#6B7C93]">{a.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Today's Interviews */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#D8E2EE] flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#1E3A5F]">Today's Interviews</h2>
                  <p className="text-xs text-[#6B7C93] mt-0.5">{INTERVIEWS_TODAY.length} scheduled</p>
                </div>
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline">Calendar</button>
              </div>
              <div className="divide-y divide-[#F4F6F9]">
                {INTERVIEWS_TODAY.map((iv) => (
                  <div key={iv.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-[#F4F6F9]/60 transition-colors">
                    <div className={`w-8 h-8 ${iv.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>{iv.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#1E3A5F] truncate">{iv.name}</div>
                      <div className="text-[10px] text-[#6B7C93] truncate">{iv.job}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-[#2E86DE]">🕐 {iv.time}</span>
                        <span className="text-[10px] text-[#aab8cb]">{iv.duration}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${iv.type === "Video Call" ? "bg-[#EBF4FF] text-[#2E86DE] border-[#2E86DE]/20" : iv.type === "Phone Screen" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-amber-50 text-amber-600 border-amber-200"}`}>
                          {iv.type}
                        </span>
                      </div>
                    </div>
                    {iv.link && (
                      <button onClick={() => showToast(`Opening ${iv.type} link…`)}
                        className="shrink-0 w-7 h-7 bg-[#EBF4FF] hover:bg-[#2E86DE] text-[#2E86DE] hover:text-white rounded-lg flex items-center justify-center transition-all">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── My Jobs + Activity ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

            {/* My Active Jobs */}
            <div className="xl:col-span-2 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#D8E2EE] flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#1E3A5F]">My Job Postings</h2>
                  <p className="text-xs text-[#6B7C93] mt-0.5">Performance overview</p>
                </div>
                <button onClick={() => showToast("Redirecting to post a job…")}
                  className="flex items-center gap-1.5 bg-[#EBF4FF] hover:bg-[#2E86DE] text-[#2E86DE] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  New Job
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F4F6F9] bg-[#F4F6F9]/60">
                      <th className="px-5 py-2.5 text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Job Title</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Views</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Apps</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider hidden md:table-cell">Deadline</th>
                      <th className="px-5 py-2.5 text-center text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Status</th>
                      <th className="px-5 py-2.5 text-right text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {MY_JOBS.map((j) => (
                      <tr key={j.id} className="hover:bg-[#F4F6F9]/60 transition-colors group">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${j.logoColor} rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0`}>{j.logo}</div>
                            <div>
                              <div className="font-semibold text-[#1E3A5F] text-sm">{j.title}</div>
                              <div className="text-[10px] text-[#6B7C93]">Posted {j.posted}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-center text-sm text-[#6B7C93]">{j.views.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-sm font-bold text-[#1E3A5F]">{j.applications}</span>
                            {j.new > 0 && <span className="text-[9px] font-bold text-emerald-600">+{j.new} new</span>}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-center hidden md:table-cell text-xs text-[#6B7C93]">{j.deadline}</td>
                        <td className="px-5 py-3.5 text-center"><StatusBadge status={j.status} /></td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => showToast(`Viewing ${j.title}`)} className="w-7 h-7 bg-[#EBF4FF] hover:bg-[#2E86DE] text-[#2E86DE] hover:text-white rounded-lg flex items-center justify-center transition-all">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                              </svg>
                            </button>
                            <button onClick={() => showToast(`Editing ${j.title}`)} className="w-7 h-7 bg-[#F4F6F9] hover:bg-[#1E3A5F] text-[#6B7C93] hover:text-white rounded-lg flex items-center justify-center transition-all">
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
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

            {/* Activity Feed */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#D8E2EE]">
                <h2 className="text-sm font-bold text-[#1E3A5F]">Recent Activity</h2>
                <p className="text-xs text-[#6B7C93] mt-0.5">Live updates</p>
              </div>
              <div className="divide-y divide-[#F4F6F9]">
                {ACTIVITY.map(({ icon, text, time, color }, i) => (
                  <div key={i} className="px-5 py-3.5 flex items-start gap-3 hover:bg-[#F4F6F9]/60 transition-colors">
                    <div className={`w-8 h-8 ${color} rounded-xl flex items-center justify-center text-sm shrink-0 mt-0.5`}>{icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#1E3A5F] leading-snug">{text}</p>
                      <p className="text-[10px] text-[#aab8cb] mt-0.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-[#F4F6F9]">
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline w-full text-center">View full activity log</button>
              </div>
            </div>
          </div>

          {/* ── Quick Actions ── */}
          <div className="mt-5 bg-white rounded-2xl border border-[#D8E2EE] p-5">
            <h2 className="text-sm font-bold text-[#1E3A5F] mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {[
                { icon: "💼", label: "Post New Job",       color: "bg-[#EBF4FF] text-[#2E86DE]", action: "Job post form opened." },
                { icon: "📋", label: "Review Applications", color: "bg-purple-50 text-purple-600",  action: "Opening applications…"  },
                { icon: "📅", label: "Schedule Interview",  color: "bg-amber-50 text-amber-600",    action: "Opening scheduler…"     },
                { icon: "💬", label: "Message Candidate",   color: "bg-emerald-50 text-emerald-600",action: "Opening messages…"      },
                { icon: "📊", label: "View Analytics",      color: "bg-[#EBF4FF] text-[#1E3A5F]",  action: "Opening analytics…"    },
                { icon: "📤", label: "Export Report",       color: "bg-[#F4F6F9] text-[#6B7C93]",  action: "Report exported."       },
              ].map(({ icon, label, color, action }) => (
                <button key={label} onClick={() => showToast(action)}
                  className="flex flex-col items-center gap-2.5 p-4 bg-[#F4F6F9] hover:bg-white border border-transparent hover:border-[#D8E2EE] rounded-2xl transition-all hover:shadow-md hover:-translate-y-0.5 group">
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-xl`}>{icon}</div>
                  <span className="text-xs font-semibold text-[#1E3A5F] text-center leading-tight">{label}</span>
                </button>
              ))}
            </div>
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
    </div>
  );
};

export default RecruiterDashboard;
