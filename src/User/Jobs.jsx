import { useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Find Jobs", "Companies", "Salary Guide", "Resources"];

const ALL_JOBS = [
  { id: 1, title: "Senior Frontend Developer", company: "Stripe", location: "Remote", type: "Full-time", salary: "$120k – $160k", logo: "S", logoColor: "bg-[#635BFF]", tags: ["React", "TypeScript", "TailwindCSS"], posted: "2d ago", category: "Technology", featured: true },
  { id: 2, title: "Product Manager", company: "Notion", location: "San Francisco, CA", type: "Full-time", salary: "$130k – $170k", logo: "N", logoColor: "bg-[#000000]", tags: ["Product Strategy", "Agile", "B2B"], posted: "1d ago", category: "Management", featured: true },
  { id: 3, title: "UX Designer", company: "Figma", location: "New York, NY", type: "Full-time", salary: "$100k – $140k", logo: "F", logoColor: "bg-[#F24E1E]", tags: ["Figma", "User Research", "Prototyping"], posted: "3d ago", category: "Design", featured: false },
  { id: 4, title: "Data Scientist", company: "Airbnb", location: "Hybrid · Austin, TX", type: "Full-time", salary: "$140k – $180k", logo: "A", logoColor: "bg-[#FF5A5F]", tags: ["Python", "ML", "SQL"], posted: "5h ago", category: "Technology", featured: true },
  { id: 5, title: "DevOps Engineer", company: "Vercel", location: "Remote", type: "Contract", salary: "$110k – $150k", logo: "V", logoColor: "bg-[#000000]", tags: ["AWS", "Docker", "CI/CD"], posted: "1d ago", category: "Technology", featured: false },
  { id: 6, title: "Marketing Lead", company: "Linear", location: "Remote", type: "Full-time", salary: "$90k – $120k", logo: "L", logoColor: "bg-[#5E6AD2]", tags: ["Growth", "SEO", "Content"], posted: "4d ago", category: "Marketing", featured: false },
  { id: 7, title: "Backend Engineer", company: "PlanetScale", location: "Remote", type: "Full-time", salary: "$130k – $165k", logo: "P", logoColor: "bg-[#0ea5e9]", tags: ["Go", "MySQL", "Kubernetes"], posted: "6h ago", category: "Technology", featured: false },
  { id: 8, title: "Brand Designer", company: "Loom", location: "San Francisco, CA", type: "Full-time", salary: "$95k – $125k", logo: "L", logoColor: "bg-[#625DF5]", tags: ["Branding", "Illustration", "Motion"], posted: "2d ago", category: "Design", featured: false },
  { id: 9, title: "Content Strategist", company: "Buffer", location: "Remote", type: "Part-time", salary: "$60k – $80k", logo: "B", logoColor: "bg-[#168EEA]", tags: ["Copywriting", "SEO", "Social Media"], posted: "3d ago", category: "Marketing", featured: false },
  { id: 10, title: "Financial Analyst", company: "Brex", location: "New York, NY", type: "Full-time", salary: "$100k – $130k", logo: "B", logoColor: "bg-[#000000]", tags: ["Excel", "Financial Modeling", "SQL"], posted: "5d ago", category: "Finance", featured: false },
  { id: 11, title: "iOS Developer", company: "Superwall", location: "Remote", type: "Full-time", salary: "$120k – $155k", logo: "S", logoColor: "bg-[#FF6B35]", tags: ["Swift", "SwiftUI", "Xcode"], posted: "1d ago", category: "Technology", featured: false },
  { id: 12, title: "HR Manager", company: "Remote.com", location: "Remote", type: "Full-time", salary: "$85k – $110k", logo: "R", logoColor: "bg-[#14B8A6]", tags: ["Recruiting", "Onboarding", "Culture"], posted: "7d ago", category: "Management", featured: false },
];

const CATEGORIES = ["All", "Technology", "Design", "Marketing", "Finance", "Management"];
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];
const SALARY_RANGES = ["Any", "$40k – $80k", "$80k – $120k", "$120k – $160k", "$160k+"];
const LOCATIONS = ["Any", "Remote", "New York, NY", "San Francisco, CA", "Austin, TX"];

const FilterChip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 whitespace-nowrap
      ${active
        ? "bg-[#2E86DE] text-white border-[#2E86DE]"
        : "bg-white text-[#6B7C93] border-[#D8E2EE] hover:border-[#2E86DE] hover:text-[#2E86DE]"
      }`}
  >
    {label}
  </button>
);

const JobCard = ({ job, view }) => (
  <Link
    to={`/jobs/${job.id}`}
    className={`bg-white border border-[#D8E2EE] hover:border-[#2E86DE]/40 hover:shadow-lg hover:shadow-[#2E86DE]/10 hover:-translate-y-0.5 transition-all duration-200 rounded-2xl group block
      ${view === "list" ? "flex items-center gap-5 p-5" : "p-6"}`}
  >
    {/* Featured badge */}
    {job.featured && (
      <span className={`${view === "list" ? "hidden" : ""} inline-block text-[10px] font-bold uppercase tracking-widest text-[#2E86DE] bg-[#EBF4FF] px-2.5 py-0.5 rounded-full mb-3`}>
        ⭐ Featured
      </span>
    )}

    <div className={view === "list" ? "flex items-center gap-4 flex-1 min-w-0" : ""}>
      {/* Logo */}
      <div className={`${job.logoColor} rounded-xl flex items-center justify-center text-white font-bold shadow-sm flex-shrink-0
        ${view === "list" ? "w-11 h-11 text-base" : "w-12 h-12 text-lg mb-4"}`}>
        {job.logo}
      </div>

      <div className={view === "list" ? "min-w-0 flex-1" : ""}>
        <div className={view === "list" ? "flex items-center gap-2 flex-wrap" : ""}>
          <h3 className="font-semibold text-[#1E3A5F] text-sm group-hover:text-[#2E86DE] transition-colors truncate">{job.title}</h3>
          {job.featured && view === "list" && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E86DE] bg-[#EBF4FF] px-2 py-0.5 rounded-full">Featured</span>
          )}
        </div>
        <p className="text-[#6B7C93] text-xs mt-0.5">{job.company}</p>

        {/* Tags — grid only below title */}
        {view === "grid" && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {job.tags.map((tag) => (
              <span key={tag} className="text-xs bg-[#F4F6F9] text-[#6B7C93] px-2.5 py-0.5 rounded-full">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>

    {/* Meta row */}
    <div className={`flex flex-wrap items-center gap-3 ${view === "list" ? "flex-shrink-0" : "mt-4 pt-4 border-t border-[#F4F6F9] justify-between"}`}>
      {view === "list" && (
        <div className="flex flex-wrap gap-1.5">
          {job.tags.map((tag) => (
            <span key={tag} className="text-xs bg-[#F4F6F9] text-[#6B7C93] px-2.5 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
      )}

      <span className="flex items-center gap-1 text-xs text-[#6B7C93]">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
        {job.location}
      </span>

      <span className="text-xs bg-[#EBF4FF] text-[#2E86DE] px-2.5 py-0.5 rounded-full font-medium">{job.type}</span>

      <span className="text-sm font-bold text-[#1E3A5F]">{job.salary}</span>

      <span className="text-xs text-[#6B7C93]">{job.posted}</span>
    </div>
  </Link>
);

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("Any");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTypes, setActiveTypes] = useState([]);
  const [activeSalary, setActiveSalary] = useState("Any");
  const [view, setView] = useState("grid");
  const [sortBy, setSortBy] = useState("Newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleType = (type) =>
    setActiveTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );

  const filtered = ALL_JOBS.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = activeCategory === "All" || job.category === activeCategory;
    const matchType = activeTypes.length === 0 || activeTypes.includes(job.type);
    const matchLoc = locationFilter === "Any" || job.location.includes(locationFilter);
    return matchSearch && matchCat && matchType && matchLoc;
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
              <a key={link} href="#" className={`text-sm font-medium transition-colors duration-150 ${link === "Find Jobs" ? "text-[#2E86DE]" : "text-[#6B7C93] hover:text-[#2E86DE]"}`}>{link}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/" className="text-sm font-semibold text-[#2E86DE] hover:underline px-3 py-2">Sign In</Link>
            <Link to="/register" className="text-sm font-semibold bg-[#2E86DE] text-white px-4 py-2 rounded-lg hover:bg-[#1a6cbf] transition-colors shadow-sm shadow-[#2E86DE]/30">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ── Page Header ── */}
      <div className="bg-gradient-to-br from-[#1E3A5F] via-[#16304f] to-[#0f2240] relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
          <p className="text-[#5BA3F5] text-xs font-semibold uppercase tracking-widest mb-2">Explore Opportunities</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">Browse All Jobs</h1>

          {/* Search bar */}
          <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-3xl shadow-xl shadow-black/20">
            <div className="flex items-center gap-3 flex-1 px-4 py-2">
              <svg className="w-4 h-4 text-[#6B7C93] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Job title, skill, or company…"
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
            <div className="w-px bg-[#D8E2EE] hidden md:block self-stretch my-1" />
            <div className="flex items-center gap-3 flex-1 px-4 py-2">
              <svg className="w-4 h-4 text-[#6B7C93] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="flex-1 outline-none text-sm text-[#1E3A5F] bg-transparent appearance-none cursor-pointer"
              >
                {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <button className="bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* ── Category Pills ── */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <FilterChip key={cat} label={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
          ))}
        </div>

        <div className="flex gap-7">

          {/* ── Sidebar Filters ── */}
          <aside className="hidden lg:block w-60 flex-shrink-0 space-y-6">

            {/* Job Type */}
            <div className="bg-white rounded-2xl p-5 border border-[#D8E2EE]">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">Job Type</h3>
              <div className="space-y-2.5">
                {JOB_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-2.5 cursor-pointer group">
                    <div
                      onClick={() => toggleType(type)}
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 cursor-pointer
                        ${activeTypes.includes(type) ? "bg-[#2E86DE] border-[#2E86DE]" : "border-[#D8E2EE] group-hover:border-[#2E86DE]"}`}
                    >
                      {activeTypes.includes(type) && (
                        <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    <span className="text-sm text-[#6B7C93] group-hover:text-[#1E3A5F] transition-colors">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Salary Range */}
            <div className="bg-white rounded-2xl p-5 border border-[#D8E2EE]">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">Salary Range</h3>
              <div className="space-y-2">
                {SALARY_RANGES.map((range) => (
                  <button
                    key={range}
                    onClick={() => setActiveSalary(range)}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all duration-150
                      ${activeSalary === range ? "bg-[#EBF4FF] text-[#2E86DE] font-semibold" : "text-[#6B7C93] hover:bg-[#F4F6F9] hover:text-[#1E3A5F]"}`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {(activeTypes.length > 0 || activeSalary !== "Any" || activeCategory !== "All") && (
              <button
                onClick={() => { setActiveTypes([]); setActiveSalary("Any"); setActiveCategory("All"); }}
                className="w-full text-sm text-[#6B7C93] hover:text-red-500 border border-[#D8E2EE] hover:border-red-300 py-2.5 rounded-xl transition-all duration-150"
              >
                ✕ Clear All Filters
              </button>
            )}
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <p className="text-sm text-[#6B7C93]">
                Showing <span className="font-semibold text-[#1E3A5F]">{filtered.length}</span> of <span className="font-semibold text-[#1E3A5F]">{ALL_JOBS.length}</span> jobs
              </p>
              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="lg:hidden flex items-center gap-1.5 text-sm font-medium text-[#6B7C93] border border-[#D8E2EE] px-3 py-2 rounded-lg hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
                  </svg>
                  Filters
                </button>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm text-[#6B7C93] border border-[#D8E2EE] rounded-lg px-3 py-2 outline-none bg-white hover:border-[#2E86DE] transition-colors cursor-pointer"
                >
                  {["Newest", "Salary: High–Low", "Most Relevant"].map((s) => <option key={s}>{s}</option>)}
                </select>

                {/* View Toggle */}
                <div className="flex border border-[#D8E2EE] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setView("grid")}
                    className={`p-2 transition-colors ${view === "grid" ? "bg-[#2E86DE] text-white" : "bg-white text-[#6B7C93] hover:bg-[#F4F6F9]"}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`p-2 transition-colors ${view === "list" ? "bg-[#2E86DE] text-white" : "bg-white text-[#6B7C93] hover:bg-[#F4F6F9]"}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Filters Panel */}
            {filtersOpen && (
              <div className="lg:hidden bg-white rounded-2xl border border-[#D8E2EE] p-5 mb-5 space-y-5">
                <div>
                  <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-3">Job Type</h3>
                  <div className="flex flex-wrap gap-2">
                    {JOB_TYPES.map((type) => (
                      <FilterChip key={type} label={type} active={activeTypes.includes(type)} onClick={() => toggleType(type)} />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-3">Salary Range</h3>
                  <div className="flex flex-wrap gap-2">
                    {SALARY_RANGES.map((range) => (
                      <FilterChip key={range} label={range} active={activeSalary === range} onClick={() => setActiveSalary(range)} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Job Cards */}
            {filtered.length > 0 ? (
              <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "flex flex-col gap-3"}>
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} view={view} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-[#D8E2EE]">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-[#1E3A5F] mb-2">No jobs found</h3>
                <p className="text-[#6B7C93] text-sm mb-5">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("All"); setActiveTypes([]); setActiveSalary("Any"); setLocationFilter("Any"); }}
                  className="text-sm font-semibold text-[#2E86DE] border border-[#2E86DE] px-5 py-2.5 rounded-xl hover:bg-[#EBF4FF] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                {[1, 2, 3].map((p) => (
                  <button key={p} className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${p === 1 ? "bg-[#2E86DE] text-white shadow-md shadow-[#2E86DE]/30" : "border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE]"}`}>{p}</button>
                ))}
                <span className="text-[#6B7C93] text-sm px-1">…</span>
                <button className="w-9 h-9 rounded-lg text-sm font-semibold border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">8</button>
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-[#D8E2EE] bg-white mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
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

export default Jobs;