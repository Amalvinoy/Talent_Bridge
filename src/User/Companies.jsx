import { useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Find Jobs", "Companies", "Salary Guide", "Resources"];

const INDUSTRIES = ["All", "Technology", "Finance", "Healthcare", "Design", "Marketing", "E-Commerce"];
const SIZES = ["Any Size", "1–50", "51–200", "201–1000", "1000+"];

const COMPANIES = [
  {
    id: 1,
    name: "Stripe",
    logo: "S",
    logoColor: "bg-[#635BFF]",
    industry: "Technology",
    size: "1000+",
    location: "San Francisco, CA",
    openJobs: 34,
    rating: 4.8,
    founded: 2010,
    description: "Global financial infrastructure platform powering payments for businesses of all sizes across 135+ countries.",
    tags: ["Payments", "FinTech", "API"],
    featured: true,
  },
  {
    id: 2,
    name: "Notion",
    logo: "N",
    logoColor: "bg-[#000000]",
    industry: "Technology",
    size: "201–1000",
    location: "San Francisco, CA",
    openJobs: 21,
    rating: 4.7,
    founded: 2016,
    description: "All-in-one workspace for notes, tasks, wikis, and databases that helps teams move faster.",
    tags: ["Productivity", "SaaS", "Collaboration"],
    featured: true,
  },
  {
    id: 3,
    name: "Figma",
    logo: "F",
    logoColor: "bg-[#F24E1E]",
    industry: "Design",
    size: "201–1000",
    location: "New York, NY",
    openJobs: 18,
    rating: 4.9,
    founded: 2012,
    description: "The collaborative interface design tool that allows teams to design, prototype, and gather feedback in one place.",
    tags: ["Design", "Collaboration", "SaaS"],
    featured: true,
  },
  {
    id: 4,
    name: "Airbnb",
    logo: "A",
    logoColor: "bg-[#FF5A5F]",
    industry: "Technology",
    size: "1000+",
    location: "San Francisco, CA",
    openJobs: 56,
    rating: 4.5,
    founded: 2008,
    description: "Online marketplace for short and long-term homestays and experiences in over 220 countries worldwide.",
    tags: ["Travel", "Marketplace", "Hospitality"],
    featured: false,
  },
  {
    id: 5,
    name: "Vercel",
    logo: "V",
    logoColor: "bg-[#000000]",
    industry: "Technology",
    size: "51–200",
    location: "Remote-first",
    openJobs: 15,
    rating: 4.8,
    founded: 2015,
    description: "The platform for frontend developers providing speed and reliability to deploy websites and web services.",
    tags: ["Cloud", "Dev Tools", "Infrastructure"],
    featured: false,
  },
  {
    id: 6,
    name: "Linear",
    logo: "L",
    logoColor: "bg-[#5E6AD2]",
    industry: "Technology",
    size: "1–50",
    location: "Remote-first",
    openJobs: 8,
    rating: 4.9,
    founded: 2019,
    description: "The issue tracking tool built for high-performance teams. Streamline software projects and cycles.",
    tags: ["Productivity", "Dev Tools", "B2B"],
    featured: false,
  },
  {
    id: 7,
    name: "PlanetScale",
    logo: "P",
    logoColor: "bg-[#0ea5e9]",
    industry: "Technology",
    size: "51–200",
    location: "Remote-first",
    openJobs: 12,
    rating: 4.7,
    founded: 2018,
    description: "The world's most advanced serverless MySQL platform built on Vitess, used by the biggest databases.",
    tags: ["Database", "MySQL", "Cloud"],
    featured: false,
  },
  {
    id: 8,
    name: "Brex",
    logo: "B",
    logoColor: "bg-[#1a1a1a]",
    industry: "Finance",
    size: "201–1000",
    location: "San Francisco, CA",
    openJobs: 29,
    rating: 4.4,
    founded: 2017,
    description: "Financial technology company offering business credit cards and cash management accounts for startups and enterprises.",
    tags: ["FinTech", "Banking", "B2B"],
    featured: false,
  },
  {
    id: 9,
    name: "Buffer",
    logo: "B",
    logoColor: "bg-[#168EEA]",
    industry: "Marketing",
    size: "1–50",
    location: "Remote-first",
    openJobs: 6,
    rating: 4.6,
    founded: 2010,
    description: "Social media management platform helping businesses grow their audiences and drive results on social media.",
    tags: ["Social Media", "SaaS", "Marketing"],
    featured: false,
  },
  {
    id: 10,
    name: "Shopify",
    logo: "S",
    logoColor: "bg-[#96BF48]",
    industry: "E-Commerce",
    size: "1000+",
    location: "Ottawa, Canada",
    openJobs: 78,
    rating: 4.5,
    founded: 2006,
    description: "Commerce platform that lets anyone start, grow, manage, and scale a business with powerful tools and integrations.",
    tags: ["E-Commerce", "Payments", "SaaS"],
    featured: true,
  },
  {
    id: 11,
    name: "Loom",
    logo: "L",
    logoColor: "bg-[#625DF5]",
    industry: "Technology",
    size: "51–200",
    location: "San Francisco, CA",
    openJobs: 10,
    rating: 4.6,
    founded: 2015,
    description: "Video messaging platform that helps you get your message across through instantly shareable video.",
    tags: ["Video", "Communication", "SaaS"],
    featured: false,
  },
  {
    id: 12,
    name: "Remote.com",
    logo: "R",
    logoColor: "bg-[#14B8A6]",
    industry: "Technology",
    size: "201–1000",
    location: "Remote-first",
    openJobs: 23,
    rating: 4.7,
    founded: 2019,
    description: "Global HR platform helping companies hire, manage, and pay employees and contractors around the world.",
    tags: ["HR Tech", "Global", "Remote Work"],
    featured: false,
  },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.floor(rating) ? "fill-[#F5A623] text-[#F5A623]" : "fill-[#D8E2EE] text-[#D8E2EE]"}`}
          viewBox="0 0 24 24"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
    <span className="text-xs font-semibold text-[#1E3A5F]">{rating}</span>
  </div>
);

const CompanyCard = ({ company }) => (
  <Link
    to={`/companies/${company.id}`}
    className="bg-white rounded-2xl border border-[#D8E2EE] hover:border-[#2E86DE]/40 hover:shadow-lg hover:shadow-[#2E86DE]/10 hover:-translate-y-1 transition-all duration-200 group block overflow-hidden"
  >
    {/* Card top color bar */}
    <div className={`h-1.5 w-full ${company.logoColor}`} />

    <div className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${company.logoColor} rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm flex-shrink-0`}>
            {company.logo}
          </div>
          <div>
            <h3 className="font-bold text-[#1E3A5F] text-sm group-hover:text-[#2E86DE] transition-colors">{company.name}</h3>
            <p className="text-[#6B7C93] text-xs mt-0.5">{company.industry}</p>
          </div>
        </div>
        {company.featured && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E86DE] bg-[#EBF4FF] px-2 py-0.5 rounded-full flex-shrink-0">
            Featured
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-[#6B7C93] text-xs leading-relaxed mb-4 line-clamp-2">{company.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {company.tags.map((tag) => (
          <span key={tag} className="text-xs bg-[#F4F6F9] text-[#6B7C93] px-2.5 py-0.5 rounded-full">{tag}</span>
        ))}
      </div>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#F4F6F9]">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span className="text-xs text-[#6B7C93] truncate">{company.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-[#6B7C93]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span className="text-xs text-[#6B7C93]">{company.size} employees</span>
        </div>
        <div>
          <StarRating rating={company.rating} />
        </div>
        <div className="flex items-center justify-end">
          <span className="text-xs font-semibold text-white bg-[#2E86DE] px-2.5 py-1 rounded-lg">
            {company.openJobs} open jobs
          </span>
        </div>
      </div>
    </div>
  </Link>
);

const Companies = () => {
  const [search, setSearch] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [activeSize, setActiveSize] = useState("Any Size");
  const [sortBy, setSortBy] = useState("Most Jobs");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filtered = COMPANIES.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchIndustry = activeIndustry === "All" || c.industry === activeIndustry;
    const matchSize = activeSize === "Any Size" || c.size === activeSize;
    const matchFeatured = !featuredOnly || c.featured;
    return matchSearch && matchIndustry && matchSize && matchFeatured;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Most Jobs") return b.openJobs - a.openJobs;
    if (sortBy === "Highest Rated") return b.rating - a.rating;
    if (sortBy === "Newest") return b.founded - a.founded;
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
              <a key={link} href="#" className={`text-sm font-medium transition-colors duration-150 ${link === "Companies" ? "text-[#2E86DE]" : "text-[#6B7C93] hover:text-[#2E86DE]"}`}>{link}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/" className="text-sm font-semibold text-[#2E86DE] hover:underline px-3 py-2">Sign In</Link>
            <Link to="/register" className="text-sm font-semibold bg-[#2E86DE] text-white px-4 py-2 rounded-lg hover:bg-[#1a6cbf] transition-colors shadow-sm shadow-[#2E86DE]/30">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* ── Hero Header ── */}
      <div className="bg-gradient-to-br from-[#1E3A5F] via-[#16304f] to-[#0f2240] relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-[#2E86DE] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-14 relative z-10">
          <p className="text-[#5BA3F5] text-xs font-semibold uppercase tracking-widest mb-2">Top Employers</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Explore Companies</h1>
          <p className="text-white/50 text-sm mb-8 max-w-lg">Discover world-class companies hiring right now. Research culture, ratings, and open roles before you apply.</p>

          {/* Search */}
          <div className="bg-white rounded-2xl p-2 flex items-center gap-3 max-w-xl shadow-xl shadow-black/20">
            <div className="flex items-center gap-3 flex-1 px-4 py-2">
              <svg className="w-4 h-4 text-[#6B7C93] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Search companies, industries, or tags…"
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
            <button className="bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold px-5 py-3 rounded-xl transition-all duration-200 shadow-md whitespace-nowrap">
              Search
            </button>
          </div>

          {/* Quick stats */}
          <div className="flex gap-6 mt-8">
            {[["4,800+", "Companies"], ["12,000+", "Open Roles"], ["220+", "Countries"]].map(([val, label]) => (
              <div key={label}>
                <span className="text-white font-bold text-xl">{val}</span>
                <span className="text-white/40 text-xs ml-2 uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* ── Industry Filter Pills ── */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              onClick={() => setActiveIndustry(ind)}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-lg border whitespace-nowrap transition-all duration-150
                ${activeIndustry === ind
                  ? "bg-[#2E86DE] text-white border-[#2E86DE]"
                  : "bg-white text-[#6B7C93] border-[#D8E2EE] hover:border-[#2E86DE] hover:text-[#2E86DE]"
                }`}
            >
              {ind}
            </button>
          ))}
        </div>

        <div className="flex gap-7">

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-56 flex-shrink-0 space-y-5">

            {/* Company Size */}
            <div className="bg-white rounded-2xl p-5 border border-[#D8E2EE]">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">Company Size</h3>
              <div className="space-y-1.5">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all duration-150
                      ${activeSize === size ? "bg-[#EBF4FF] text-[#2E86DE] font-semibold" : "text-[#6B7C93] hover:bg-[#F4F6F9] hover:text-[#1E3A5F]"}`}
                  >
                    {size === "Any Size" ? size : `${size} employees`}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Toggle */}
            <div className="bg-white rounded-2xl p-5 border border-[#D8E2EE]">
              <h3 className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">Filter</h3>
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm text-[#6B7C93] group-hover:text-[#1E3A5F] transition-colors">Featured only</span>
                <div
                  onClick={() => setFeaturedOnly(!featuredOnly)}
                  className={`w-10 h-5 rounded-full relative transition-colors duration-200 cursor-pointer flex-shrink-0 ${featuredOnly ? "bg-[#2E86DE]" : "bg-[#D8E2EE]"}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${featuredOnly ? "left-5" : "left-0.5"}`} />
                </div>
              </label>
            </div>

            {/* Clear */}
            {(activeIndustry !== "All" || activeSize !== "Any Size" || featuredOnly) && (
              <button
                onClick={() => { setActiveIndustry("All"); setActiveSize("Any Size"); setFeaturedOnly(false); }}
                className="w-full text-sm text-[#6B7C93] hover:text-red-500 border border-[#D8E2EE] hover:border-red-300 py-2.5 rounded-xl transition-all duration-150"
              >
                ✕ Clear Filters
              </button>
            )}
          </aside>

          {/* ── Main Grid ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <p className="text-sm text-[#6B7C93]">
                Showing <span className="font-semibold text-[#1E3A5F]">{sorted.length}</span> companies
              </p>
              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm text-[#6B7C93] border border-[#D8E2EE] rounded-lg px-3 py-2 outline-none bg-white hover:border-[#2E86DE] transition-colors cursor-pointer"
                >
                  {["Most Jobs", "Highest Rated", "Newest"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Featured Row */}
            {!featuredOnly && activeIndustry === "All" && search === "" && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider">⭐ Featured Companies</span>
                  <div className="flex-1 h-px bg-[#D8E2EE]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {COMPANIES.filter((c) => c.featured).map((company) => (
                    <Link
                      key={company.id}
                      to={`/companies/${company.id}`}
                      className="bg-white rounded-2xl border border-[#D8E2EE] hover:border-[#2E86DE]/40 hover:shadow-lg hover:shadow-[#2E86DE]/10 hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col items-center text-center group"
                    >
                      <div className={`w-14 h-14 ${company.logoColor} rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-md mb-3`}>
                        {company.logo}
                      </div>
                      <h3 className="font-bold text-[#1E3A5F] text-sm group-hover:text-[#2E86DE] transition-colors">{company.name}</h3>
                      <p className="text-[#6B7C93] text-xs mt-0.5 mb-3">{company.industry}</p>
                      <span className="text-xs font-semibold text-[#2E86DE] bg-[#EBF4FF] px-3 py-1 rounded-full">{company.openJobs} open roles</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* All Companies Section header */}
            {!featuredOnly && activeIndustry === "All" && search === "" && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold text-[#1E3A5F] uppercase tracking-wider">All Companies</span>
                <div className="flex-1 h-px bg-[#D8E2EE]" />
              </div>
            )}

            {/* Company Cards Grid */}
            {sorted.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {sorted.map((company) => (
                  <CompanyCard key={company.id} company={company} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-[#D8E2EE]">
                <div className="text-5xl mb-4">🏢</div>
                <h3 className="text-lg font-bold text-[#1E3A5F] mb-2">No companies found</h3>
                <p className="text-[#6B7C93] text-sm mb-5">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => { setSearch(""); setActiveIndustry("All"); setActiveSize("Any Size"); setFeaturedOnly(false); }}
                  className="text-sm font-semibold text-[#2E86DE] border border-[#2E86DE] px-5 py-2.5 rounded-xl hover:bg-[#EBF4FF] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {sorted.length > 0 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                {[1, 2, 3].map((p) => (
                  <button key={p} className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${p === 1 ? "bg-[#2E86DE] text-white shadow-md shadow-[#2E86DE]/30" : "border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE]"}`}>{p}</button>
                ))}
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── CTA Banner ── */}
      <div className="max-w-7xl mx-auto px-6 pb-16 mt-4">
        <div className="bg-gradient-to-br from-[#1E3A5F] to-[#0f2240] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#2E86DE] opacity-10 translate-x-1/4 -translate-y-1/4 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-2">Are you hiring?</h2>
            <p className="text-white/50 text-sm max-w-sm">Post your jobs on TalentBridge and reach thousands of qualified candidates within 24 hours.</p>
          </div>
          <div className="flex gap-3 relative z-10 flex-shrink-0">
            <a href="#" className="bg-[#2E86DE] hover:bg-[#1a6cbf] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#2E86DE]/30 whitespace-nowrap">
              Post a Job
            </a>
            <a href="#" className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all border border-white/20 whitespace-nowrap">
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-[#D8E2EE] bg-white">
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

export default Companies;