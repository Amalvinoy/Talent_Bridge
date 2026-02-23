import { useState, useRef, useEffect } from "react";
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

// ── Mock Conversations ─────────────────────────────────────────────
const INITIAL_CONVERSATIONS = [
  {
    id: 1,
    name: "Aisha Patel",
    avatar: "AP",
    avatarColor: "bg-[#14B8A6]",
    role: "Data Scientist Candidate",
    online: true,
    unread: 2,
    lastTime: "10:42 AM",
    lastMsg: "Thank you so much! I'll confirm the slot by EOD.",
    pinned: true,
    messages: [
      { id: 1, from: "them", text: "Hi Rachel! I just wanted to follow up on my application for the Data Scientist position.", time: "Feb 22, 9:00 AM", read: true },
      { id: 2, from: "me",   text: "Hi Aisha! Great to hear from you. Your application stood out — we'd love to move you to the technical round.", time: "Feb 22, 9:15 AM", read: true },
      { id: 3, from: "them", text: "That's wonderful news! When would the interview be?", time: "Feb 22, 9:20 AM", read: true },
      { id: 4, from: "me",   text: "We're looking at Feb 24 at 10:00 AM via Google Meet. Does that work for you?", time: "Feb 22, 9:30 AM", read: true },
      { id: 5, from: "them", text: "That works perfectly for me. Should I prepare anything specific?", time: "Feb 22, 9:45 AM", read: true },
      { id: 6, from: "me",   text: "Yes — we'll cover ML system design and one coding problem. Brush up on distributed training patterns.", time: "Feb 23, 9:00 AM", read: true },
      { id: 7, from: "them", text: "Perfect, I'll prepare for those topics. One quick question — will it be one interviewer or a panel?", time: "Feb 23, 10:30 AM", read: false },
      { id: 8, from: "them", text: "Thank you so much! I'll confirm the slot by EOD.", time: "Feb 23, 10:42 AM", read: false },
    ],
  },
  {
    id: 2,
    name: "Carlos Reyes",
    avatar: "CR",
    avatarColor: "bg-[#8B5CF6]",
    role: "Senior Frontend Developer Candidate",
    online: true,
    unread: 1,
    lastTime: "9:58 AM",
    lastMsg: "Looking forward to the interview later today!",
    pinned: true,
    messages: [
      { id: 1, from: "me",   text: "Hi Carlos! I'm Rachel from Stripe's recruiting team. I reviewed your application and was really impressed by your work.", time: "Feb 20, 8:00 AM", read: true },
      { id: 2, from: "them", text: "Hi Rachel! Thank you, that's great to hear. I'm very excited about the opportunity.", time: "Feb 20, 8:30 AM", read: true },
      { id: 3, from: "me",   text: "We'd like to schedule a technical interview with you. Are you available this week?", time: "Feb 20, 8:45 AM", read: true },
      { id: 4, from: "them", text: "Absolutely! I'm free most days — what works best for the team?", time: "Feb 20, 9:00 AM", read: true },
      { id: 5, from: "me",   text: "Let's do today, Feb 23 at 11:30 AM. The meeting link is in your email. It'll be with Sara Lin as well.", time: "Feb 22, 4:00 PM", read: true },
      { id: 6, from: "them", text: "Looking forward to the interview later today!", time: "Feb 23, 9:58 AM", read: false },
    ],
  },
  {
    id: 3,
    name: "David Kim",
    avatar: "DK",
    avatarColor: "bg-[#1E3A5F]",
    role: "Data Scientist Candidate",
    online: false,
    unread: 0,
    lastTime: "Feb 18",
    lastMsg: "Sounds great. I'll be there. Thanks Rachel!",
    pinned: false,
    messages: [
      { id: 1, from: "me",   text: "Hi David! I'm reaching out regarding your application for our Data Scientist role. Your PhD thesis on distributed ML caught our attention.", time: "Feb 17, 10:00 AM", read: true },
      { id: 2, from: "them", text: "Hi Rachel! Thanks for reaching out. I'm genuinely excited about this opportunity.", time: "Feb 17, 11:00 AM", read: true },
      { id: 3, from: "me",   text: "We'd like to fast-track you to the shortlist stage. Can we schedule a call to align on expectations?", time: "Feb 17, 11:30 AM", read: true },
      { id: 4, from: "them", text: "Absolutely! I'm flexible this week.", time: "Feb 17, 12:00 PM", read: true },
      { id: 5, from: "me",   text: "I've scheduled a culture fit video call for Feb 24 at 3:00 PM. Details sent to your email.", time: "Feb 18, 9:00 AM", read: true },
      { id: 6, from: "them", text: "Sounds great. I'll be there. Thanks Rachel!", time: "Feb 18, 9:30 AM", read: true },
    ],
  },
  {
    id: 4,
    name: "Nina Suzuki",
    avatar: "NS",
    avatarColor: "bg-[#F59E0B]",
    role: "Product Manager Candidate",
    online: false,
    unread: 1,
    lastTime: "Feb 20",
    lastMsg: "Is there anything I should prepare for the executive round?",
    pinned: false,
    messages: [
      { id: 1, from: "me",   text: "Hi Nina, congratulations on being shortlisted for the PM role! We were very impressed with your background.", time: "Feb 19, 2:00 PM", read: true },
      { id: 2, from: "them", text: "Thank you Rachel! I'm so glad to hear that. What are the next steps?", time: "Feb 19, 2:30 PM", read: true },
      { id: 3, from: "me",   text: "You'll have an executive interview tomorrow, Feb 24 at 9:00 AM at our HQ, room 4A. You'll meet with our CEO.", time: "Feb 19, 3:00 PM", read: true },
      { id: 4, from: "them", text: "Is there anything I should prepare for the executive round?", time: "Feb 20, 10:00 AM", read: false },
    ],
  },
  {
    id: 5,
    name: "Priya Nair",
    avatar: "PN",
    avatarColor: "bg-[#10B981]",
    role: "UX Designer — Offer Extended",
    online: true,
    unread: 0,
    lastTime: "Feb 21",
    lastMsg: "I'll review the offer letter tonight and get back to you.",
    pinned: false,
    messages: [
      { id: 1, from: "me",   text: "Hi Priya! I'm thrilled to share that we'd like to extend an official offer for the Lead UX Designer role.", time: "Feb 20, 5:00 PM", read: true },
      { id: 2, from: "them", text: "Oh wow! That's amazing news, thank you so much!", time: "Feb 20, 5:15 PM", read: true },
      { id: 3, from: "me",   text: "Congratulations! The formal offer letter has been sent to your email. Please review and let us know by Feb 25.", time: "Feb 20, 5:30 PM", read: true },
      { id: 4, from: "them", text: "I'll review the offer letter tonight and get back to you.", time: "Feb 21, 9:00 AM", read: true },
    ],
  },
  {
    id: 6,
    name: "Ethan Brooks",
    avatar: "EB",
    avatarColor: "bg-[#7C3AED]",
    role: "Backend Engineer Candidate",
    online: true,
    unread: 0,
    lastTime: "Feb 23",
    lastMsg: "Sure, I'll dial in at 4. Thanks!",
    pinned: false,
    messages: [
      { id: 1, from: "me",   text: "Hi Ethan! We have your technical interview scheduled for today at 4:00 PM. All set on your end?", time: "Feb 23, 8:00 AM", read: true },
      { id: 2, from: "them", text: "Yep, all good! I've been reviewing Node.js internals all morning.", time: "Feb 23, 8:30 AM", read: true },
      { id: 3, from: "me",   text: "Great! The Google Meet link is in the original invite. See you at 4!", time: "Feb 23, 8:45 AM", read: true },
      { id: 4, from: "them", text: "Sure, I'll dial in at 4. Thanks!", time: "Feb 23, 9:00 AM", read: true },
    ],
  },
  {
    id: 7,
    name: "Sarah Johnson",
    avatar: "SJ",
    avatarColor: "bg-[#635BFF]",
    role: "Senior Frontend Developer Candidate",
    online: false,
    unread: 0,
    lastTime: "Feb 22",
    lastMsg: "Sounds good, I'll be ready for the call at 2 PM.",
    pinned: false,
    messages: [
      { id: 1, from: "me",   text: "Hi Sarah! We'd love to schedule an initial HR screening call. Are you available tomorrow?", time: "Feb 22, 11:00 AM", read: true },
      { id: 2, from: "them", text: "Hi Rachel! Yes, I'm available. What time works?", time: "Feb 22, 11:30 AM", read: true },
      { id: 3, from: "me",   text: "Great, let's do 2:00 PM via phone. I'll call your registered number.", time: "Feb 22, 12:00 PM", read: true },
      { id: 4, from: "them", text: "Sounds good, I'll be ready for the call at 2 PM.", time: "Feb 22, 12:15 PM", read: true },
    ],
  },
];

// ── Helpers ────────────────────────────────────────────────────────
const QUICK_REPLIES = [
  "Thank you for your message!",
  "We'd love to schedule an interview.",
  "Could you share your availability this week?",
  "I'll get back to you shortly.",
  "Congratulations! We'd like to extend an offer.",
];

// ══════════════════════════════════════════════════════════════════
const RecruiterMessages = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav,   setActiveNav]   = useState("Messages");

  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeConv,    setActiveConv]    = useState(INITIAL_CONVERSATIONS[0]);
  const [search,        setSearch]        = useState("");
  const [msgSearch,     setMsgSearch]     = useState("");
  const [msgInput,      setMsgInput]      = useState("");
  const [showQuick,     setShowQuick]     = useState(false);
  const [showInfo,      setShowInfo]      = useState(false);
  const [filter,        setFilter]        = useState("All"); // All | Unread | Pinned

  const messagesEndRef = useRef(null);
  const inputRef       = useRef(null);

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.id, activeConv?.messages?.length]);

  const openConv = (conv) => {
    // Mark as read
    setConversations((prev) =>
      prev.map((c) => c.id === conv.id
        ? { ...c, unread: 0, messages: c.messages.map((m) => ({ ...m, read: true })) }
        : c
      )
    );
    setActiveConv({ ...conv, unread: 0, messages: conv.messages.map((m) => ({ ...m, read: true })) });
    setMsgSearch("");
    setShowQuick(false);
  };

  const sendMessage = (text) => {
    const t = (text || msgInput).trim();
    if (!t) return;
    const newMsg = { id: Date.now(), from: "me", text: t, time: "Now", read: true };
    const updater = (c) => c.id === activeConv.id
      ? { ...c, messages: [...c.messages, newMsg], lastMsg: t, lastTime: "Now" }
      : c;
    setConversations((prev) => prev.map(updater));
    setActiveConv((prev) => ({ ...prev, messages: [...prev.messages, newMsg], lastMsg: t, lastTime: "Now" }));
    setMsgInput("");
    setShowQuick(false);
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const togglePin = (id) => {
    setConversations((prev) => prev.map((c) => c.id === id ? { ...c, pinned: !c.pinned } : c));
    if (activeConv?.id === id) setActiveConv((c) => ({ ...c, pinned: !c.pinned }));
  };

  const filteredConvs = conversations
    .filter((c) => {
      const q = search.toLowerCase();
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q) || c.lastMsg.toLowerCase().includes(q);
      if (filter === "Unread") return matchQ && c.unread > 0;
      if (filter === "Pinned") return matchQ && c.pinned;
      return matchQ;
    })
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return 0;
    });

  const displayedMessages = activeConv
    ? (msgSearch
        ? activeConv.messages.filter((m) => m.text.toLowerCase().includes(msgSearch.toLowerCase()))
        : activeConv.messages)
    : [];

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
                <span className={`w-5 h-5 text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0 ${activeNav === label ? "bg-white/30" : "bg-[#2E86DE]"}`}>
                  {totalUnread > 0 && label === "Messages" ? totalUnread : badge}
                </span>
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

      {/* ══ MESSAGES LAYOUT ══════════════════════════════════════════ */}
      <div className="flex-1 flex min-w-0 h-screen overflow-hidden">

        {/* ── Conversation List ── */}
        <div className="w-80 shrink-0 bg-white border-r border-[#D8E2EE] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-[#D8E2EE]">
            <div className="flex items-center gap-2">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-[#6B7C93] hover:text-[#1E3A5F] transition-colors mr-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <span className="font-bold text-[#1E3A5F]">Messages</span>
              {totalUnread > 0 && (
                <span className="w-5 h-5 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center">{totalUnread}</span>
              )}
            </div>
            <button className="w-8 h-8 bg-[#EBF4FF] hover:bg-[#2E86DE] text-[#2E86DE] hover:text-white rounded-xl flex items-center justify-center transition-all" title="New message">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          {/* Search */}
          <div className="px-4 py-3 border-b border-[#F4F6F9]">
            <div className="flex items-center gap-2 bg-[#F4F6F9] rounded-xl px-3 py-2">
              <svg className="w-3.5 h-3.5 text-[#6B7C93] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search conversations…"
                className="bg-transparent outline-none text-xs text-[#1E3A5F] placeholder-[#aab8cb] w-full" />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 px-4 py-2 border-b border-[#F4F6F9]">
            {["All", "Unread", "Pinned"].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${filter === f ? "bg-[#2E86DE] text-white shadow-sm" : "text-[#6B7C93] hover:text-[#1E3A5F] hover:bg-[#F4F6F9]"}`}>
                {f}
                {f === "Unread" && totalUnread > 0 && <span className="ml-1">({totalUnread})</span>}
                {f === "Pinned" && conversations.filter((c) => c.pinned).length > 0 && <span className="ml-1">({conversations.filter((c) => c.pinned).length})</span>}
              </button>
            ))}
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto">
            {filteredConvs.length === 0 ? (
              <div className="py-16 text-center text-xs text-[#6B7C93]">No conversations found.</div>
            ) : filteredConvs.map((conv) => (
              <button key={conv.id} onClick={() => openConv(conv)}
                className={`w-full px-4 py-3.5 flex items-start gap-3 hover:bg-[#F4F6F9] transition-all border-b border-[#F4F6F9] last:border-0 text-left
                  ${activeConv?.id === conv.id ? "bg-[#EBF4FF]/60 border-r-2 border-r-[#2E86DE]" : ""}`}>
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className={`w-10 h-10 ${conv.avatarColor} rounded-full flex items-center justify-center text-white text-xs font-bold`}>{conv.avatar}</div>
                  {conv.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full" />}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-sm font-semibold truncate ${conv.unread > 0 ? "text-[#1E3A5F]" : "text-[#6B7C93]"}`}>{conv.name}</span>
                      {conv.pinned && <span className="text-[#aab8cb] text-[10px]">📌</span>}
                    </div>
                    <span className="text-[10px] text-[#aab8cb] shrink-0 ml-2">{conv.lastTime}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-[11px] truncate ${conv.unread > 0 ? "text-[#1E3A5F] font-medium" : "text-[#aab8cb]"}`}>{conv.lastMsg}</p>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0">{conv.unread}</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Message Thread ── */}
        {activeConv ? (
          <div className="flex-1 flex flex-col min-w-0 bg-[#F4F6F9]">
            {/* Thread header */}
            <div className="h-16 bg-white border-b border-[#D8E2EE] px-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className={`w-10 h-10 ${activeConv.avatarColor} rounded-full flex items-center justify-center text-white text-sm font-bold`}>{activeConv.avatar}</div>
                  {activeConv.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full" />}
                </div>
                <div>
                  <div className="font-bold text-[#1E3A5F] text-sm">{activeConv.name}</div>
                  <div className="text-[10px] text-[#6B7C93]">
                    {activeConv.online ? <span className="text-emerald-500 font-semibold">● Online</span> : "● Offline"} · {activeConv.role}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Search in thread */}
                <div className="hidden md:flex items-center gap-2 bg-[#F4F6F9] border border-[#D8E2EE] rounded-xl px-3 py-1.5 w-44">
                  <svg className="w-3.5 h-3.5 text-[#6B7C93] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input value={msgSearch} onChange={(e) => setMsgSearch(e.target.value)} type="text" placeholder="Search messages…"
                    className="bg-transparent outline-none text-xs text-[#1E3A5F] placeholder-[#aab8cb] w-full" />
                </div>
                <button onClick={() => togglePin(activeConv.id)}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all border text-sm ${activeConv.pinned ? "bg-[#2E86DE] text-white border-[#2E86DE]" : "bg-white text-[#6B7C93] border-[#D8E2EE] hover:border-[#2E86DE] hover:text-[#2E86DE]"}`}
                  title={activeConv.pinned ? "Unpin" : "Pin"}>📌</button>
                <button onClick={() => setShowInfo(!showInfo)}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all border ${showInfo ? "bg-[#2E86DE] text-white border-[#2E86DE]" : "bg-white text-[#6B7C93] border-[#D8E2EE] hover:border-[#2E86DE] hover:text-[#2E86DE]"}`}
                  title="Candidate info">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" /><path d="M6 20v-2a6 6 0 0 1 12 0v2" />
                  </svg>
                </button>
                <button className="w-8 h-8 bg-white border border-[#D8E2EE] hover:border-[#2E86DE] text-[#6B7C93] hover:text-[#2E86DE] rounded-xl flex items-center justify-center transition-all" title="Schedule interview">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Main area: messages + optional info panel */}
            <div className="flex flex-1 min-h-0">
              {/* Messages */}
              <div className="flex-1 flex flex-col min-w-0">
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                  {msgSearch && displayedMessages.length === 0 && (
                    <div className="text-center text-xs text-[#6B7C93] py-8">No messages match "{msgSearch}"</div>
                  )}
                  {displayedMessages.map((msg, idx) => {
                    const isMe = msg.from === "me";
                    const prevMsg = displayedMessages[idx - 1];
                    const showDate = !prevMsg || prevMsg.time !== msg.time;
                    return (
                      <div key={msg.id}>
                        {showDate && idx === 0 && (
                          <div className="flex items-center gap-3 my-2">
                            <div className="flex-1 h-px bg-[#D8E2EE]" />
                            <span className="text-[10px] text-[#aab8cb] font-medium whitespace-nowrap">{msg.time}</span>
                            <div className="flex-1 h-px bg-[#D8E2EE]" />
                          </div>
                        )}
                        <div className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                          {!isMe && (
                            <div className={`w-7 h-7 ${activeConv.avatarColor} rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mb-0.5`}>{activeConv.avatar}</div>
                          )}
                          <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                            <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
                              ${isMe
                                ? "bg-[#2E86DE] text-white rounded-br-sm"
                                : "bg-white text-[#1E3A5F] rounded-bl-sm border border-[#D8E2EE]"}
                              ${msgSearch && msg.text.toLowerCase().includes(msgSearch.toLowerCase()) ? "ring-2 ring-amber-400" : ""}`}>
                              {msg.text}
                            </div>
                            <div className={`flex items-center gap-1 mt-1 ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                              <span className="text-[9px] text-[#aab8cb]">{msg.time}</span>
                              {isMe && (
                                <svg className={`w-3 h-3 ${msg.read ? "text-[#2E86DE]" : "text-[#aab8cb]"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick replies */}
                {showQuick && (
                  <div className="px-5 pb-2">
                    <div className="bg-white rounded-2xl border border-[#D8E2EE] p-3">
                      <p className="text-[10px] font-bold text-[#6B7C93] mb-2 uppercase tracking-wider">Quick Replies</p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_REPLIES.map((qr) => (
                          <button key={qr} onClick={() => sendMessage(qr)}
                            className="text-xs px-3 py-1.5 bg-[#EBF4FF] text-[#2E86DE] hover:bg-[#2E86DE] hover:text-white rounded-xl transition-all font-medium">
                            {qr}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Input bar */}
                <div className="bg-white border-t border-[#D8E2EE] px-5 py-3 shrink-0">
                  <div className="flex items-end gap-3">
                    <button onClick={() => setShowQuick(!showQuick)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all border shrink-0 self-end mb-0.5 ${showQuick ? "bg-[#2E86DE] text-white border-[#2E86DE]" : "bg-[#F4F6F9] text-[#6B7C93] border-transparent hover:border-[#D8E2EE] hover:text-[#1E3A5F]"}`}
                      title="Quick replies">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </button>
                    <div className="flex-1 bg-[#F4F6F9] border border-[#D8E2EE] focus-within:border-[#2E86DE] rounded-2xl px-4 py-2.5 transition-colors">
                      <textarea
                        ref={inputRef}
                        value={msgInput}
                        onChange={(e) => setMsgInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                        placeholder="Type a message… (Enter to send, Shift+Enter for new line)"
                        rows={1}
                        className="w-full bg-transparent outline-none text-sm text-[#1E3A5F] placeholder-[#aab8cb] resize-none leading-relaxed"
                        style={{ maxHeight: "120px", overflowY: "auto" }}
                        onInput={(e) => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px"; }}
                      />
                    </div>
                    <button onClick={() => sendMessage()}
                      disabled={!msgInput.trim()}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 self-end ${msgInput.trim() ? "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-md shadow-[#2E86DE]/20 hover:-translate-y-0.5" : "bg-[#F4F6F9] text-[#aab8cb] cursor-not-allowed"}`}>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* ── Info Panel ── */}
              {showInfo && (
                <div className="w-72 shrink-0 bg-white border-l border-[#D8E2EE] overflow-y-auto">
                  <div className="p-5 space-y-4">
                    <div className="flex flex-col items-center text-center gap-2 pt-2">
                      <div className={`w-16 h-16 ${activeConv.avatarColor} rounded-full flex items-center justify-center text-white text-2xl font-bold`}>{activeConv.avatar}</div>
                      <div>
                        <div className="font-bold text-[#1E3A5F] text-base">{activeConv.name}</div>
                        <div className="text-xs text-[#6B7C93]">{activeConv.role}</div>
                        <div className={`text-[10px] font-semibold mt-1 ${activeConv.online ? "text-emerald-500" : "text-[#aab8cb]"}`}>
                          {activeConv.online ? "● Online now" : "● Offline"}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { icon: "💬", label: "Messages",       value: activeConv.messages.length },
                        { icon: "📌", label: "Pinned",         value: activeConv.pinned ? "Yes" : "No" },
                        { icon: "🕐", label: "Last Active",    value: activeConv.lastTime },
                        { icon: "📨", label: "Unread",         value: conversations.find((c) => c.id === activeConv.id)?.unread || 0 },
                      ].map(({ icon, label, value }) => (
                        <div key={label} className="bg-[#F4F6F9] rounded-xl p-3">
                          <div className="text-[10px] text-[#6B7C93] mb-0.5">{icon} {label}</div>
                          <div className="text-sm font-bold text-[#1E3A5F]">{value}</div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#1E3A5F]">Quick Actions</h4>
                      {[
                        { label: "📅 Schedule Interview", color: "bg-[#EBF4FF] text-[#2E86DE] hover:bg-[#2E86DE] hover:text-white" },
                        { label: "📋 View Application",   color: "bg-purple-50 text-purple-600 hover:bg-purple-500 hover:text-white" },
                        { label: "👤 View Profile",       color: "bg-[#F4F6F9] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white" },
                        { label: "🔗 LinkedIn",           color: "bg-[#EBF4FF] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white" },
                      ].map(({ label, color }) => (
                        <button key={label} className={`w-full text-left text-xs font-semibold px-3 py-2.5 rounded-xl transition-all ${color}`}>{label}</button>
                      ))}
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#1E3A5F] mb-2">Shared in Conversation</h4>
                      <div className="space-y-2">
                        {[
                          { icon: "📄", label: "Interview invite link", sub: "Google Meet" },
                          { icon: "📋", label: "Role description PDF",  sub: "Attached" },
                        ].map(({ icon, label, sub }) => (
                          <div key={label} className="flex items-center gap-3 bg-[#F4F6F9] rounded-xl p-3 cursor-pointer hover:bg-[#EBF4FF] transition-all">
                            <span className="text-lg shrink-0">{icon}</span>
                            <div>
                              <div className="text-xs font-semibold text-[#1E3A5F]">{label}</div>
                              <div className="text-[10px] text-[#6B7C93]">{sub}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Empty state */
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 bg-[#F4F6F9]">
            <div className="w-20 h-20 bg-[#EBF4FF] rounded-3xl flex items-center justify-center text-4xl">💬</div>
            <div>
              <h3 className="text-lg font-bold text-[#1E3A5F]">Your Messages</h3>
              <p className="text-sm text-[#6B7C93] mt-1">Select a conversation to start messaging.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterMessages;
