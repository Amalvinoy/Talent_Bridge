import { useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Find Jobs", "Companies", "Salary Guide", "Resources"];

const INDUSTRIES = ["All", "Technology", "Design", "Finance", "Marketing", "Healthcare", "Management"];
const EXPERIENCE_LEVELS = ["All Levels", "Entry Level", "Mid Level", "Senior", "Lead / Manager"];
const LOCATIONS = ["United States", "Remote", "New York, NY", "San Francisco, CA", "Austin, TX", "Seattle, WA"];

const SALARY_DATA = [
  { id: 1, title: "Frontend Developer", industry: "Technology", entry: 72000, mid: 105000, senior: 148000, lead: 185000, trend: "+8%", trending: true, icon: "💻", skills: ["React", "TypeScript", "CSS"] },
  { id: 2, title: "Backend Engineer", industry: "Technology", entry: 78000, mid: 112000, senior: 158000, lead: 195000, trend: "+10%", trending: true, icon: "⚙️", skills: ["Node.js", "Python", "PostgreSQL"] },
  { id: 3, title: "Data Scientist", industry: "Technology", entry: 85000, mid: 120000, senior: 165000, lead: 210000, trend: "+12%", trending: true, icon: "📊", skills: ["Python", "ML", "SQL"] },
  { id: 4, title: "UX Designer", industry: "Design", entry: 62000, mid: 90000, senior: 128000, lead: 160000, trend: "+6%", trending: true, icon: "🎨", skills: ["Figma", "Research", "Prototyping"] },
  { id: 5, title: "Product Manager", industry: "Management", entry: 80000, mid: 118000, senior: 158000, lead: 200000, trend: "+9%", trending: true, icon: "📋", skills: ["Roadmapping", "Agile", "Analytics"] },
  { id: 6, title: "DevOps Engineer", industry: "Technology", entry: 80000, mid: 115000, senior: 155000, lead: 190000, trend: "+11%", trending: true, icon: "🔧", skills: ["AWS", "Docker", "Kubernetes"] },
  { id: 7, title: "Financial Analyst", industry: "Finance", entry: 60000, mid: 88000, senior: 120000, lead: 155000, trend: "+5%", trending: false, icon: "💰", skills: ["Excel", "Modeling", "Valuation"] },
  { id: 8, title: "Marketing Manager", industry: "Marketing", entry: 55000, mid: 80000, senior: 112000, lead: 145000, trend: "+4%", trending: false, icon: "📣", skills: ["SEO", "Analytics", "Strategy"] },
  { id: 9, title: "Full Stack Developer", industry: "Technology", entry: 76000, mid: 110000, senior: 152000, lead: 192000, trend: "+9%", trending: true, icon: "🖥️", skills: ["React", "Node.js", "AWS"] },
  { id: 10, title: "Brand Designer", industry: "Design", entry: 55000, mid: 80000, senior: 112000, lead: 140000, trend: "+5%", trending: false, icon: "🖌️", skills: ["Branding", "Illustration", "Motion"] },
  { id: 11, title: "Registered Nurse", industry: "Healthcare", entry: 58000, mid: 75000, senior: 95000, lead: 115000, trend: "+7%", trending: true, icon: "🏥", skills: ["Patient Care", "EMR", "Critical Thinking"] },
  { id: 12, title: "Content Strategist", industry: "Marketing", entry: 48000, mid: 70000, senior: 95000, lead: 120000, trend: "+3%", trending: false, icon: "✍️", skills: ["Copywriting", "SEO", "Analytics"] },
];

const TOP_PAYING = [
  { title: "Machine Learning Engineer", avg: "$195,000", growth: "+14%", icon: "🤖" },
  { title: "Staff Software Engineer", avg: "$210,000", growth: "+11%", icon: "👨‍💻" },
  { title: "Principal Product Manager", avg: "$198,000", growth: "+9%", icon: "🚀" },
  { title: "Cloud Architect", avg: "$180,000", growth: "+13%", icon: "☁️" },
  { title: "Head of Design", avg: "$172,000", growth: "+8%", icon: "🎯" },
];

const MARKET_INSIGHTS = [
  { label: "Avg. Salary Increase (2025)", value: "+8.4%", sub: "vs. 5.2% inflation", positive: true },
  { label: "Remote Premium", value: "+12%", sub: "vs. on-site equivalent", positive: true },
  { label: "Tech vs. Non-Tech", value: "1.6×", sub: "higher median in tech", positive: true },
  { label: "Gender Pay Gap", value: "−18%", sub: "women earn less on avg.", positive: false },
];

const formatSalary = (val) =>
  "$" + (val >= 1000 ? (val / 1000).toFixed(0) + "k" : val);

const SalaryBar = ({ entry, mid, senior, lead, activeLevel }) => {
  const max = 230000;
  const levels = { "All Levels": mid, "Entry Level": entry, "Mid Level": mid, "Senior": senior, "Lead / Manager": lead };
  const val = levels[activeLevel] ?? mid;
  const pct = Math.round((val / max) * 100);

  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-[#6B7C93] mb-1.5">
        <span>{formatSalary(entry)}</span>
        <span className="font-bold text-[#1E3A5F]">{formatSalary(val)} avg</span>
        <span>{formatSalary(lead)}</span>
      </div>
      <div className="h-2 bg-[#F4F6F9] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#2E86DE] to-[#5BA3F5] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-[#aab8cb] mt-1">
        <span>Entry</span>
        <span>Lead</span>
      </div>
    </div>
  );
};

const SalaryGuide = () => {
  const [search, setSearch] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All Levels");
  const [activeLocation, setActiveLocation] = useState("United States");
  const [sortBy, setSortBy] = useState("Highest Salary");
  const [selectedRole, setSelectedRole] = useState(null);

  const filtered = SALARY_DATA.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchIndustry = activeIndustry === "All" || r.industry === activeIndustry;
    return matchSearch && matchIndustry;
  });

  const getSalaryForLevel = (r) => {
    if (activeLevel === "Entry Level") return r.entry;
    if (activeLevel === "Mid Level") return r.mid;
    if (activeLevel === "Senior") return r.senior;
    if (activeLevel === "Lead / Manager") return r.lead;
    return r.mid;
  };

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Highest Salary") return getSalaryForLevel(b) - getSalaryForLevel(a);
    if (sortBy === "A – Z") return a.title.localeCompare(b.title);
    if (sortBy === "Fastest Growing") return parseInt(b.trend) - parseInt(a.trend);
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-[#1E3A5F]">

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[#D8E2EE]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#2E86DE] rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.99 16.54 1.5 14.72 1.5c-1.22 0-2.3.72-2.97 1.8L12 4.35l-.75-1.05C10.58 2.22 9.5 1.5 8.28 1.5 6.46 1.5 5 2.99 5 4.65c0 .47.11.91.18 1.35H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
              </svg>
            </div>
            <span className="text-[#1E3A5F] font-bold text-lg tracking-wide">TalentBridge</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className={`text-sm font-medium transition-colors duration-150 ${link === "Salary Guide" ? "text-[#2E86DE]" : "text-[#6B7C93] hover:text-[#2E86DE]"}`}>{link}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/" className="text-sm font-semibold text-[#2E86DE] hover:underline px-3 py-2">Sign In</Link>
            <Link to="/register" className="text-sm font-semibold bg-[#2E86DE] text-white px-4 py-2 rounded-lg hover:bg-[#1a6cbf] transition-colors shadow-sm shadow-[#2E86DE]/30">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-[#1E3A5F] via-[#16304f] to-[#0f2240] relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />
        <div className="absolute -bottom-12 left-1/3 w-60 h-60 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-14 relative z-10">
          <p className="text-[#5BA3F5] text-xs font-semibold uppercase tracking-widest mb-2">Know Your Worth</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Salary Guide 2026</h1>
          <p className="text-white/50 text-sm mb-8 max-w-lg">
            Real compensation data across roles, industries, and experience levels — so you can negotiate with confidence.
          </p>

          {/* Search + Location */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="bg-white rounded-xl flex items-center gap-3 px-4 py-3 flex-1 shadow-lg shadow-black/20">
              <svg className="w-4 h-4 text-[#6B7C93] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Search role or skill…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 outline-none text-sm text-[#1E3A5F] placeholder-[#aab8cb] bg-transparent"
              />
              {search && (
                <button onClick={() => setSearch("")} className="text-[#6B7C93] hover:text-[#1E3A5F]">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              )}
            </div>
            <div className="bg-white rounded-xl flex items-center gap-3 px-4 py-3 shadow-lg shadow-black/20">
              <svg className="w-4 h-4 text-[#6B7C93] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <select
                value={activeLocation}
                onChange={(e) => setActiveLocation(e.target.value)}
                className="outline-none text-sm text-[#1E3A5F] bg-transparent cursor-pointer appearance-none pr-2"
              >
                {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {/* Market Insights Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {MARKET_INSIGHTS.map(({ label, value, sub, positive }) => (
              <div key={label} className="bg-white/8 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className={`text-2xl font-bold mb-1 ${positive ? "text-[#5BA3F5]" : "text-[#FF6B6B]"}`}>{value}</div>
                <div className="text-white text-xs font-semibold mb-0.5">{label}</div>
                <div className="text-white/40 text-xs">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* ── Top Paying Roles ── */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider">🔥 Fastest Growing Salaries</span>
            <div className="flex-1 h-px bg-[#D8E2EE]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TOP_PAYING.map(({ title, avg, growth, icon }) => (
              <div key={title} className="bg-white rounded-2xl border border-[#D8E2EE] p-5 hover:border-[#2E86DE]/40 hover:shadow-md hover:shadow-[#2E86DE]/10 hover:-translate-y-0.5 transition-all duration-200 text-center group cursor-pointer">
                <div className="text-3xl mb-3">{icon}</div>
                <div className="text-lg font-bold text-[#1E3A5F] mb-0.5">{avg}</div>
                <div className="text-xs text-[#6B7C93] mb-2 leading-snug">{title}</div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">{growth} YoY</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Filter Bar ── */}
        <div className="bg-white rounded-2xl border border-[#D8E2EE] p-4 mb-6 flex flex-wrap gap-4 items-center">
          {/* Industry pills */}
          <div className="flex gap-2 flex-wrap flex-1">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all duration-150
                  ${activeIndustry === ind
                    ? "bg-[#2E86DE] text-white border-[#2E86DE]"
                    : "text-[#6B7C93] border-[#D8E2EE] hover:border-[#2E86DE] hover:text-[#2E86DE]"
                  }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="flex gap-3 flex-shrink-0 flex-wrap">
            {/* Experience level */}
            <select
              value={activeLevel}
              onChange={(e) => setActiveLevel(e.target.value)}
              className="text-sm text-[#6B7C93] border border-[#D8E2EE] rounded-lg px-3 py-2 outline-none bg-white hover:border-[#2E86DE] transition-colors cursor-pointer"
            >
              {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm text-[#6B7C93] border border-[#D8E2EE] rounded-lg px-3 py-2 outline-none bg-white hover:border-[#2E86DE] transition-colors cursor-pointer"
            >
              {["Highest Salary", "A – Z", "Fastest Growing"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-[#6B7C93] mb-4">
          Showing <span className="font-semibold text-[#1E3A5F]">{sorted.length}</span> roles · Data for <span className="font-semibold text-[#1E3A5F]">{activeLocation}</span>
        </p>

        <div className="flex gap-7">

          {/* ── Salary Cards ── */}
          <div className="flex-1 min-w-0">
            {sorted.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {sorted.map((role) => (
                  <div
                    key={role.id}
                    onClick={() => setSelectedRole(selectedRole?.id === role.id ? null : role)}
                    className={`bg-white rounded-2xl border transition-all duration-200 cursor-pointer group
                      ${selectedRole?.id === role.id
                        ? "border-[#2E86DE] shadow-lg shadow-[#2E86DE]/15"
                        : "border-[#D8E2EE] hover:border-[#2E86DE]/40 hover:shadow-md hover:shadow-[#2E86DE]/10 hover:-translate-y-0.5"
                      }`}
                  >
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{role.icon}</span>
                          <div>
                            <h3 className="font-bold text-[#1E3A5F] text-sm group-hover:text-[#2E86DE] transition-colors">{role.title}</h3>
                            <p className="text-[#6B7C93] text-xs mt-0.5">{role.industry}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${role.trending ? "text-emerald-600 bg-emerald-50" : "text-[#6B7C93] bg-[#F4F6F9]"}`}>
                            {role.trend} YoY
                          </span>
                        </div>
                      </div>

                      {/* Highlighted salary */}
                      <div className="my-3">
                        <span className="text-2xl font-bold text-[#1E3A5F]">{formatSalary(getSalaryForLevel(role))}</span>
                        <span className="text-[#6B7C93] text-xs ml-2">/ year · {activeLevel === "All Levels" ? "mid level" : activeLevel.toLowerCase()}</span>
                      </div>

                      {/* Salary bar */}
                      <SalaryBar {...role} activeLevel={activeLevel} />

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {role.skills.map((s) => (
                          <span key={s} className="text-xs bg-[#F4F6F9] text-[#6B7C93] px-2.5 py-0.5 rounded-full">{s}</span>
                        ))}
                      </div>
                    </div>

                    {/* Expanded detail panel */}
                    {selectedRole?.id === role.id && (
                      <div className="border-t border-[#EBF4FF] bg-[#F8FBFF] px-6 py-5 rounded-b-2xl">
                        <p className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">Salary Breakdown</p>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { level: "Entry Level", val: role.entry },
                            { level: "Mid Level", val: role.mid },
                            { level: "Senior", val: role.senior },
                            { level: "Lead / Manager", val: role.lead },
                          ].map(({ level, val }) => (
                            <div key={level} className="bg-white rounded-xl p-3 border border-[#D8E2EE]">
                              <div className="text-xs text-[#6B7C93] mb-1">{level}</div>
                              <div className="text-base font-bold text-[#1E3A5F]">{formatSalary(val)}</div>
                            </div>
                          ))}
                        </div>
                        <Link
                          to="/jobs"
                          className="mt-4 w-full flex items-center justify-center gap-2 bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-[#2E86DE]/30"
                        >
                          View {role.title} Jobs
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-[#D8E2EE]">
                <div className="text-5xl mb-4">💸</div>
                <h3 className="text-lg font-bold text-[#1E3A5F] mb-2">No roles found</h3>
                <p className="text-[#6B7C93] text-sm mb-5">Try a different search term or industry.</p>
                <button
                  onClick={() => { setSearch(""); setActiveIndustry("All"); }}
                  className="text-sm font-semibold text-[#2E86DE] border border-[#2E86DE] px-5 py-2.5 rounded-xl hover:bg-[#EBF4FF] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          {/* ── Right Sidebar Tips ── */}
          <aside className="hidden xl:block w-64 flex-shrink-0 space-y-5">

            {/* Negotiation Tips */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">💡 Negotiation Tips</h3>
              <ul className="space-y-3">
                {[
                  "Always negotiate — 70% of employers expect it.",
                  "Anchor high: start 15–20% above your target.",
                  "Research market rates before any interview.",
                  "Consider total comp: equity, bonus & benefits.",
                  "Get every offer in writing before accepting.",
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-[#EBF4FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#2E86DE] text-[10px] font-bold">{i + 1}</span>
                    </div>
                    <span className="text-xs text-[#6B7C93] leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Remote vs On-site */}
            <div className="bg-white rounded-2xl border border-[#D8E2EE] p-5">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">🌐 Remote Premium</h3>
              <p className="text-xs text-[#6B7C93] leading-relaxed mb-4">Remote workers in tech earn on average <span className="font-bold text-[#1E3A5F]">12% more</span> than their on-site peers due to access to global salary bands.</p>
              <div className="space-y-2.5">
                {[["Remote", 92], ["Hybrid", 75], ["On-site", 63]].map(([label, pct]) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#6B7C93]">{label}</span>
                      <span className="font-semibold text-[#1E3A5F]">{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-[#F4F6F9] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2E86DE] to-[#5BA3F5] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-[#aab8cb] mt-3">Satisfaction & compensation score</p>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-[#1E3A5F] to-[#0f2240] rounded-2xl p-5 text-center relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#2E86DE] opacity-20 pointer-events-none" />
              <div className="relative z-10">
                <div className="text-3xl mb-3">📄</div>
                <h3 className="text-sm font-bold text-white mb-2">Get Your Free Salary Report</h3>
                <p className="text-white/50 text-xs mb-4">Personalized to your role, experience, and location.</p>
                <button className="w-full bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-xs font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-md">
                  Download Report
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Disclaimer ── */}
        <p className="text-xs text-[#aab8cb] mt-10 text-center max-w-2xl mx-auto leading-relaxed">
          Salary data is aggregated from 50,000+ self-reported compensation entries and verified job postings. Figures represent base salary in USD and may vary by company size, location, and individual experience. Last updated January 2026.
        </p>
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-[#D8E2EE] bg-white mt-10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#2E86DE] rounded-md flex items-center justify-center">
              <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.99 16.54 1.5 14.72 1.5c-1.22 0-2.3.72-2.97 1.8L12 4.35l-.75-1.05C10.58 2.22 9.5 1.5 8.28 1.5 6.46 1.5 5 2.99 5 4.65c0 .47.11.91.18 1.35H3c-1.1 0-2 .9-2 2v13c0 1.1.9 2 2 2h17c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z" />
              </svg>
            </div>
            <span className="text-[#1E3A5F] font-bold text-sm">TalentBridge</span>
          </div>
          <p className="text-xs text-[#6B7C93]">© 2026 TalentBridge. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-xs text-[#6B7C93] hover:text-[#2E86DE] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SalaryGuide;