import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ── Sidebar nav items ──────────────────────────────────────────────
const SIDEBAR_ITEMS = [
  { icon: "📊", label: "Dashboard",    path: "/admin"              },
  { icon: "💼", label: "Job Listings", path: "/admin/jobs"         },
  { icon: "👥", label: "Users",        path: "/admin/users"        },
  { icon: "🏢", label: "Companies",    path: "/admin/companies"    },
  { icon: "📋", label: "Applications", path: "/admin/applications" },
  { icon: "📈", label: "Analytics",    path: "/admin/analytics"    },
  { icon: "⚙️", label: "Settings",     path: "/admin/settings"     },
];

// ── Stats cards ────────────────────────────────────────────────────
const STATS = [
  { label: "Total Jobs", value: "12,480", change: "+124", positive: true, icon: "💼", color: "bg-[#EBF4FF] text-[#2E86DE]" },
  { label: "Active Users", value: "84,320", change: "+2,140", positive: true, icon: "👥", color: "bg-emerald-50 text-emerald-600" },
  { label: "Applications", value: "34,760", change: "+980", positive: true, icon: "📋", color: "bg-purple-50 text-purple-600" },
  { label: "Companies", value: "4,812", change: "+38", positive: true, icon: "🏢", color: "bg-amber-50 text-amber-600" },
];

// ── Recent Applications ────────────────────────────────────────────
const APPLICATIONS = [
  { id: 1, name: "Sarah Johnson", job: "Senior Frontend Dev", company: "Stripe", status: "Reviewing", date: "Feb 22", avatar: "SJ", avatarColor: "bg-[#635BFF]" },
  { id: 2, name: "Marcus Lee", job: "Product Manager", company: "Notion", status: "Shortlisted", date: "Feb 22", avatar: "ML", avatarColor: "bg-[#FF5A5F]" },
  { id: 3, name: "Aisha Patel", job: "Data Scientist", company: "Airbnb", status: "Hired", date: "Feb 21", avatar: "AP", avatarColor: "bg-[#14B8A6]" },
  { id: 4, name: "Tom Nguyen", job: "UX Designer", company: "Figma", status: "Rejected", date: "Feb 21", avatar: "TN", avatarColor: "bg-[#F24E1E]" },
  { id: 5, name: "Lily Chen", job: "DevOps Engineer", company: "Vercel", status: "Applied", date: "Feb 20", avatar: "LC", avatarColor: "bg-[#5E6AD2]" },
  { id: 6, name: "James Rivera", job: "Marketing Lead", company: "Linear", status: "Reviewing", date: "Feb 20", avatar: "JR", avatarColor: "bg-[#0ea5e9]" },
];

// ── Recent Job Listings ────────────────────────────────────────────
const RECENT_JOBS = [
  { id: 1, title: "Senior Frontend Developer", company: "Stripe", logo: "S", logoColor: "bg-[#635BFF]", applications: 48, status: "Active", posted: "2d ago" },
  { id: 2, title: "Product Manager", company: "Notion", logo: "N", logoColor: "bg-[#000000]", applications: 34, status: "Active", posted: "3d ago" },
  { id: 3, title: "Data Scientist", company: "Airbnb", logo: "A", logoColor: "bg-[#FF5A5F]", applications: 61, status: "Active", posted: "4d ago" },
  { id: 4, title: "UX Designer", company: "Figma", logo: "F", logoColor: "bg-[#F24E1E]", applications: 27, status: "Paused", posted: "5d ago" },
  { id: 5, title: "DevOps Engineer", company: "Vercel", logo: "V", logoColor: "bg-[#000000]", applications: 19, status: "Active", posted: "6d ago" },
];

// ── Recent Users ───────────────────────────────────────────────────
const RECENT_USERS = [
  { name: "Sarah Johnson", email: "sarah@email.com", role: "Job Seeker", joined: "Feb 22", avatar: "SJ", avatarColor: "bg-[#635BFF]", verified: true },
  { name: "Marcus Lee", email: "marcus@company.io", role: "Recruiter", joined: "Feb 21", avatar: "ML", avatarColor: "bg-[#FF5A5F]", verified: true },
  { name: "Aisha Patel", email: "aisha@email.com", role: "Job Seeker", joined: "Feb 21", avatar: "AP", avatarColor: "bg-[#14B8A6]", verified: false },
  { name: "Tom Nguyen", email: "tom@startup.io", role: "Recruiter", joined: "Feb 20", avatar: "TN", avatarColor: "bg-[#F24E1E]", verified: true },
];

// ── Activity Feed ──────────────────────────────────────────────────
const ACTIVITY = [
  { icon: "💼", text: "New job posted by Stripe", time: "5m ago", color: "bg-[#EBF4FF]" },
  { icon: "👤", text: "New user registered: Sarah Johnson", time: "12m ago", color: "bg-emerald-50" },
  { icon: "📋", text: "Application submitted for DevOps role", time: "28m ago", color: "bg-purple-50" },
  { icon: "🏢", text: "Notion updated company profile", time: "1h ago", color: "bg-amber-50" },
  { icon: "✅", text: "Aisha Patel marked as Hired", time: "2h ago", color: "bg-emerald-50" },
  { icon: "⚠️", text: "Job listing paused: UX Designer", time: "3h ago", color: "bg-red-50" },
  { icon: "💼", text: "New job posted by Airbnb", time: "4h ago", color: "bg-[#EBF4FF]" },
];

// ── Bar chart data ─────────────────────────────────────────────────
const BAR_DATA = [
  { day: "Mon", apps: 65, jobs: 12 },
  { day: "Tue", apps: 82, jobs: 18 },
  { day: "Wed", apps: 74, jobs: 14 },
  { day: "Thu", apps: 91, jobs: 22 },
  { day: "Fri", apps: 110, jobs: 28 },
  { day: "Sat", apps: 48, jobs: 8 },
  { day: "Sun", apps: 36, jobs: 6 },
];
const MAX_APP = Math.max(...BAR_DATA.map((d) => d.apps));

// ── Status badge ───────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const styles = {
    Active:      "bg-emerald-50 text-emerald-600 border border-emerald-200",
    Paused:      "bg-amber-50 text-amber-600 border border-amber-200",
    Reviewing:   "bg-[#EBF4FF] text-[#2E86DE] border border-[#2E86DE]/20",
    Shortlisted: "bg-purple-50 text-purple-600 border border-purple-200",
    Hired:       "bg-emerald-50 text-emerald-600 border border-emerald-200",
    Rejected:    "bg-red-50 text-red-500 border border-red-200",
    Applied:     "bg-[#F4F6F9] text-[#6B7C93] border border-[#D8E2EE]",
  };
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${styles[status] ?? styles.Applied}`}>
      {status}
    </span>
  );
};

// ══════════════════════════════════════════════════════════════════
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-[#1E3A5F] flex">

      {/* ══ SIDEBAR ══════════════════════════════════════════════════ */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} bg-gradient-to-b from-[#1E3A5F] to-[#0f2240] flex-shrink-0 flex flex-col transition-all duration-300 relative z-20 min-h-screen`}>

        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-white/10 gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-[#2E86DE] rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.99 16.54 1.5 14.72 1.5c-1.22 0-2.3.72-2.97 1.8L12 4.35l-.75-1.05C10.58 2.22 9.5 1.5 8.28 1.5 6.46 1.5 5 2.99 5 4.65c0 .47.11.91.18 1.35H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
            </svg>
          </div>
          {sidebarOpen && <span className="text-white font-bold text-sm tracking-wide whitespace-nowrap">TalentBridge</span>}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {SIDEBAR_ITEMS.map(({ icon, label, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group
                ${activeNav === label
                  ? "bg-[#2E86DE] text-white shadow-lg shadow-[#2E86DE]/30"
                  : "text-white/50 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span className="text-base flex-shrink-0">{icon}</span>
              {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{label}</span>}
            </button>
          ))}
        </nav>

        {/* Admin profile at bottom */}
        <div className={`p-3 border-t border-white/10 ${sidebarOpen ? "flex items-center gap-3" : "flex justify-center"}`}>
          <div className="w-8 h-8 bg-[#2E86DE] rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AD</div>
          {sidebarOpen && (
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">Admin User</div>
              <div className="text-white/40 text-[10px] truncate">admin@talentbridge.io</div>
            </div>
          )}
        </div>
      </aside>

      {/* ══ MAIN AREA ════════════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* ── Top Bar ── */}
        <header className="h-16 bg-white border-b border-[#D8E2EE] flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {/* Collapse toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-[#6B7C93] hover:text-[#1E3A5F] transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#6B7C93]">Admin</span>
              <svg className="w-3.5 h-3.5 text-[#D8E2EE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              <span className="font-semibold text-[#1E3A5F]">{activeNav}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-[#F4F6F9] border border-[#D8E2EE] rounded-xl px-3 py-2 w-52">
              <svg className="w-4 h-4 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input type="text" placeholder="Search…" className="bg-transparent outline-none text-sm text-[#1E3A5F] placeholder-[#aab8cb] w-full" />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
              </button>

              {/* Notification dropdown */}
              {notifOpen && (
                <div className="absolute right-0 top-12 w-72 bg-white border border-[#D8E2EE] rounded-2xl shadow-xl shadow-black/10 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#D8E2EE] flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1E3A5F]">Notifications</span>
                    <span className="text-xs text-[#2E86DE] font-medium cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  {ACTIVITY.slice(0, 3).map((a, i) => (
                    <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-[#F4F6F9] transition-colors cursor-pointer border-b border-[#F4F6F9] last:border-0">
                      <div className={`w-8 h-8 ${a.color} rounded-lg flex items-center justify-center flex-shrink-0 text-sm`}>{a.icon}</div>
                      <div>
                        <p className="text-xs text-[#1E3A5F] leading-snug">{a.text}</p>
                        <p className="text-[10px] text-[#6B7C93] mt-0.5">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="w-9 h-9 bg-[#2E86DE] rounded-xl flex items-center justify-center text-white text-xs font-bold cursor-pointer">AD</div>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main className="flex-1 p-6 overflow-y-auto">

          {/* Page title */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#1E3A5F]">Dashboard Overview</h1>
              <p className="text-[#6B7C93] text-sm mt-0.5">Welcome back, Admin · Monday, Feb 23 2026</p>
            </div>
            <button className="flex items-center gap-2 bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-[#2E86DE]/30 hover:-translate-y-0.5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Post New Job
            </button>
          </div>

          {/* ── Stats Row ── */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {STATS.map(({ label, value, change, positive, icon, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-[#D8E2EE] p-5 hover:shadow-md hover:shadow-[#2E86DE]/5 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-lg`}>{icon}</div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${positive ? "text-emerald-600 bg-emerald-50" : "text-red-500 bg-red-50"}`}>
                    {positive ? "↑" : "↓"} {change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-[#1E3A5F]">{value}</div>
                <div className="text-xs text-[#6B7C93] mt-1">{label}</div>
              </div>
            ))}
          </div>

          {/* ── Chart + Activity Row ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">

            {/* Bar Chart */}
            <div className="xl:col-span-2 bg-white rounded-2xl border border-[#D8E2EE] p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-sm font-bold text-[#1E3A5F]">Weekly Activity</h2>
                  <p className="text-xs text-[#6B7C93] mt-0.5">Applications & job posts this week</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#6B7C93]">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-[#2E86DE] inline-block" />Applications</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-[#D8E2EE] inline-block" />Jobs Posted</span>
                </div>
              </div>

              {/* Chart */}
              <div className="flex items-end gap-3 h-44">
                {BAR_DATA.map(({ day, apps, jobs }) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full flex items-end gap-1 h-36">
                      {/* Applications bar */}
                      <div className="flex-1 flex flex-col justify-end">
                        <div
                          className="w-full bg-[#2E86DE] hover:bg-[#1a6cbf] rounded-t-lg transition-all duration-500 cursor-pointer group relative"
                          style={{ height: `${(apps / MAX_APP) * 100}%` }}
                        >
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E3A5F] text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {apps}
                          </div>
                        </div>
                      </div>
                      {/* Jobs bar */}
                      <div className="flex-1 flex flex-col justify-end">
                        <div
                          className="w-full bg-[#D8E2EE] hover:bg-[#aab8cb] rounded-t-lg transition-all duration-500 cursor-pointer group relative"
                          style={{ height: `${(jobs / MAX_APP) * 100}%` }}
                        >
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E3A5F] text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {jobs}
                          </div>
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#6B7C93] font-medium">{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-[#1E3A5F]">Live Activity</h2>
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              </div>
              <div className="space-y-3 flex-1 overflow-y-auto max-h-52">
                {ACTIVITY.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-7 h-7 ${item.color} rounded-lg flex items-center justify-center text-xs flex-shrink-0`}>{item.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#1E3A5F] leading-snug">{item.text}</p>
                      <p className="text-[10px] text-[#aab8cb] mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Tables Row ── */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-6">

            {/* Recent Applications Table */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4F6F9]">
                <h2 className="text-sm font-bold text-[#1E3A5F]">Recent Applications</h2>
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F4F6F9]">
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-5 py-2.5">Applicant</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Job</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Status</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {APPLICATIONS.map((app) => (
                      <tr key={app.id} className="hover:bg-[#F8FBFF] transition-colors group">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 ${app.avatarColor} rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                              {app.avatar}
                            </div>
                            <span className="text-xs font-semibold text-[#1E3A5F] truncate">{app.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <div className="text-xs text-[#1E3A5F] truncate max-w-[120px]">{app.job}</div>
                          <div className="text-[10px] text-[#6B7C93]">{app.company}</div>
                        </td>
                        <td className="px-3 py-3"><StatusBadge status={app.status} /></td>
                        <td className="px-3 py-3 text-xs text-[#6B7C93]">{app.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Job Listings Table */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4F6F9]">
                <h2 className="text-sm font-bold text-[#1E3A5F]">Recent Job Listings</h2>
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F4F6F9]">
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-5 py-2.5">Job</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Apps</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Status</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {RECENT_JOBS.map((job) => (
                      <tr key={job.id} className="hover:bg-[#F8FBFF] transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 ${job.logoColor} rounded-lg flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                              {job.logo}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-[#1E3A5F] truncate max-w-[130px]">{job.title}</div>
                              <div className="text-[10px] text-[#6B7C93]">{job.posted}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <span className="text-xs font-bold text-[#1E3A5F]">{job.applications}</span>
                        </td>
                        <td className="px-3 py-3"><StatusBadge status={job.status} /></td>
                        <td className="px-3 py-3">
                          <div className="flex gap-1.5">
                            <button className="text-[10px] font-semibold text-[#2E86DE] bg-[#EBF4FF] hover:bg-[#2E86DE] hover:text-white px-2 py-1 rounded-lg transition-all duration-150">Edit</button>
                            <button className="text-[10px] font-semibold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-2 py-1 rounded-lg transition-all duration-150">Remove</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ── Recent Users + Quick Actions ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

            {/* Recent Users */}
            <div className="xl:col-span-2 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4F6F9]">
                <h2 className="text-sm font-bold text-[#1E3A5F]">Recent Users</h2>
                <button className="text-xs text-[#2E86DE] font-semibold hover:underline">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F4F6F9]">
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-5 py-2.5">User</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Role</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Verified</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Joined</th>
                      <th className="text-left text-[10px] font-bold text-[#6B7C93] uppercase tracking-wider px-3 py-2.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F6F9]">
                    {RECENT_USERS.map((user, i) => (
                      <tr key={i} className="hover:bg-[#F8FBFF] transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 ${user.avatarColor} rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                              {user.avatar}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-[#1E3A5F]">{user.name}</div>
                              <div className="text-[10px] text-[#6B7C93]">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${user.role === "Recruiter" ? "bg-purple-50 text-purple-600" : "bg-[#EBF4FF] text-[#2E86DE]"}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          {user.verified
                            ? <span className="text-emerald-500 text-sm">✓</span>
                            : <span className="text-[#aab8cb] text-sm">–</span>}
                        </td>
                        <td className="px-3 py-3 text-xs text-[#6B7C93]">{user.joined}</td>
                        <td className="px-3 py-3">
                          <div className="flex gap-1.5">
                            <button className="text-[10px] font-semibold text-[#2E86DE] bg-[#EBF4FF] hover:bg-[#2E86DE] hover:text-white px-2 py-1 rounded-lg transition-all duration-150">View</button>
                            <button className="text-[10px] font-semibold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-2 py-1 rounded-lg transition-all duration-150">Ban</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5">
              <h2 className="text-sm font-bold text-[#1E3A5F] mb-4">Quick Actions</h2>
              <div className="space-y-2.5">
                {[
                  { icon: "💼", label: "Post New Job", color: "bg-[#EBF4FF] text-[#2E86DE] hover:bg-[#2E86DE] hover:text-white" },
                  { icon: "🏢", label: "Add Company", color: "bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white" },
                  { icon: "👤", label: "Add Admin User", color: "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white" },
                  { icon: "📊", label: "Export Report", color: "bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white" },
                  { icon: "⚙️", label: "Site Settings", color: "bg-[#F4F6F9] text-[#6B7C93] hover:bg-[#1E3A5F] hover:text-white" },
                  { icon: "📣", label: "Send Announcement", color: "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white" },
                ].map(({ icon, label, color }) => (
                  <button
                    key={label}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${color}`}
                  >
                    <span>{icon}</span>
                    {label}
                  </button>
                ))}
              </div>

              {/* System Status */}
              <div className="mt-5 pt-4 border-t border-[#F4F6F9]">
                <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-3">System Status</h3>
                {[
                  { label: "API", status: "Operational" },
                  { label: "Database", status: "Operational" },
                  { label: "Search", status: "Degraded" },
                ].map(({ label, status }) => (
                  <div key={label} className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#6B7C93]">{label}</span>
                    <span className={`text-[10px] font-bold flex items-center gap-1 ${status === "Operational" ? "text-emerald-500" : "text-amber-500"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${status === "Operational" ? "bg-emerald-400" : "bg-amber-400"}`} />
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;