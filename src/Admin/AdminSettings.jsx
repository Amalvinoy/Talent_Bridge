import { useState } from "react";
import { useNavigate } from "react-router-dom";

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

// ── Settings sections ──────────────────────────────────────────────
const SECTIONS = [
  { id: "general",       icon: "🏠", label: "General" },
  { id: "profile",       icon: "👤", label: "Admin Profile" },
  { id: "notifications", icon: "🔔", label: "Notifications" },
  { id: "security",      icon: "🔒", label: "Security" },
  { id: "appearance",    icon: "🎨", label: "Appearance" },
  { id: "email",         icon: "✉️", label: "Email & SMTP" },
  { id: "integrations",  icon: "🔗", label: "Integrations" },
  { id: "danger",        icon: "⚠️", label: "Danger Zone" },
];

// ── Toggle ─────────────────────────────────────────────────────────
const Toggle = ({ value, onChange }) => (
  <button
    onClick={() => onChange(!value)}
    className={`relative w-10 h-6 rounded-full transition-all duration-200 shrink-0 focus:outline-none ${value ? "bg-[#2E86DE]" : "bg-[#D8E2EE]"}`}
  >
    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${value ? "left-5" : "left-1"}`} />
  </button>
);

// ── Section Card ───────────────────────────────────────────────────
const Card = ({ title, description, children }) => (
  <div className="bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden shadow-sm mb-5">
    <div className="px-6 py-4 border-b border-[#D8E2EE]">
      <h2 className="text-sm font-bold text-[#1E3A5F]">{title}</h2>
      {description && <p className="text-xs text-[#6B7C93] mt-0.5">{description}</p>}
    </div>
    <div className="px-6 py-5">{children}</div>
  </div>
);

// ── Text Input ─────────────────────────────────────────────────────
const Field = ({ label, hint, children }) => (
  <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 py-4 border-b border-[#F4F6F9] last:border-0">
    <div className="sm:w-52 shrink-0">
      <label className="text-sm font-semibold text-[#1E3A5F]">{label}</label>
      {hint && <p className="text-xs text-[#6B7C93] mt-0.5 leading-snug">{hint}</p>}
    </div>
    <div className="flex-1">{children}</div>
  </div>
);

const TextInput = ({ value, onChange, placeholder, type = "text", disabled }) => (
  <input
    type={type} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled}
    className="w-full border border-[#D8E2EE] rounded-xl px-4 py-2.5 text-sm text-[#1E3A5F] placeholder-[#aab8cb] outline-none focus:border-[#2E86DE] focus:ring-2 focus:ring-[#2E86DE]/20 transition-all disabled:bg-[#F4F6F9] disabled:text-[#aab8cb] disabled:cursor-not-allowed"
  />
);

const SelectInput = ({ value, onChange, options }) => (
  <select
    value={value} onChange={(e) => onChange(e.target.value)}
    className="w-full border border-[#D8E2EE] rounded-xl px-4 py-2.5 text-sm text-[#1E3A5F] outline-none focus:border-[#2E86DE] focus:ring-2 focus:ring-[#2E86DE]/20 bg-white transition-all cursor-pointer"
  >
    {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
  </select>
);

// ══════════════════════════════════════════════════════════════════
const AdminSettings = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav]     = useState("Settings");
  const [activeSection, setSection]   = useState("general");
  const [notifOpen, setNotifOpen]     = useState(false);
  const [toast, setToast]             = useState(null);
  const [dangerModal, setDangerModal] = useState(null); // "cache" | "data" | "account"
  const [pwModal, setPwModal]         = useState(false);
  const [saved, setSaved]             = useState({});   // tracks unsaved sections

  // ── General ─────────────────────────────────────────────────────
  const [siteName, setSiteName]           = useState("TalentBridge");
  const [siteTagline, setSiteTagline]     = useState("Find your next opportunity");
  const [siteUrl, setSiteUrl]             = useState("https://talentbridge.io");
  const [supportEmail, setSupportEmail]   = useState("support@talentbridge.io");
  const [timezone, setTimezone]           = useState("UTC-05:00 Eastern");
  const [language, setLanguage]           = useState("English (US)");
  const [maintenanceMode, setMaintenance] = useState(false);

  // ── Profile ──────────────────────────────────────────────────────
  const [firstName, setFirstName] = useState("Admin");
  const [lastName, setLastName]   = useState("User");
  const [adminEmail, setAdminEmail] = useState("admin@talentbridge.io");
  const [phone, setPhone]         = useState("+1 (555) 000-0001");
  const [bio, setBio]             = useState("");
  const [avatarColor, setAvatarColor] = useState("bg-[#2E86DE]");

  // ── Notifications ────────────────────────────────────────────────
  const [notifNewUser, setNotifNewUser]         = useState(true);
  const [notifNewApp, setNotifNewApp]           = useState(true);
  const [notifNewJob, setNotifNewJob]           = useState(false);
  const [notifNewCompany, setNotifNewCompany]   = useState(true);
  const [notifWeeklyReport, setNotifWeekly]     = useState(true);
  const [notifSecurity, setNotifSecurity]       = useState(true);
  const [notifEmail, setNotifEmail]             = useState(true);
  const [notifBrowser, setNotifBrowser]         = useState(false);

  // ── Security ─────────────────────────────────────────────────────
  const [twoFactor, setTwoFactor]         = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("30 minutes");
  const [loginAlerts, setLoginAlerts]     = useState(true);
  const [pwCurrent, setPwCurrent]         = useState("");
  const [pwNew, setPwNew]                 = useState("");
  const [pwConfirm, setPwConfirm]         = useState("");

  // ── Appearance ───────────────────────────────────────────────────
  const [accentColor, setAccentColor]     = useState("#2E86DE");
  const [compactMode, setCompactMode]     = useState(false);
  const [animationsOn, setAnimationsOn]   = useState(true);
  const [sidebarStyle, setSidebarStyle]   = useState("Gradient");

  // ── Email ────────────────────────────────────────────────────────
  const [smtpHost, setSmtpHost]     = useState("smtp.sendgrid.net");
  const [smtpPort, setSmtpPort]     = useState("587");
  const [smtpUser, setSmtpUser]     = useState("apikey");
  const [smtpPass, setSmtpPass]     = useState("••••••••••••••••");
  const [fromName, setFromName]     = useState("TalentBridge");
  const [fromEmail, setFromEmail]   = useState("noreply@talentbridge.io");

  // ── Integrations ─────────────────────────────────────────────────
  const [googleEnabled, setGoogle]   = useState(true);
  const [linkedinEnabled, setLinkedIn] = useState(true);
  const [githubEnabled, setGithub]   = useState(false);
  const [analyticsId, setAnalyticsId] = useState("G-XXXXXXXXXX");
  const [stripeKey, setStripeKey]    = useState("pk_live_••••••••••••");

  // ── Helpers ───────────────────────────────────────────────────────
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = (section) => {
    setSaved((p) => ({ ...p, [section]: true }));
    setTimeout(() => setSaved((p) => ({ ...p, [section]: false })), 2000);
    showToast("Settings saved successfully.");
  };

  const handleChangePassword = () => {
    if (!pwCurrent || !pwNew || !pwConfirm) return;
    if (pwNew !== pwConfirm) { showToast("Passwords do not match.", "error"); return; }
    setPwCurrent(""); setPwNew(""); setPwConfirm("");
    setPwModal(false);
    showToast("Password changed successfully.");
  };

  // ── Sections ──────────────────────────────────────────────────────
  const renderSection = () => {
    switch (activeSection) {

      // ── GENERAL ──────────────────────────────────────────────────
      case "general": return (
        <>
          <Card title="Site Configuration" description="Core settings for your TalentBridge platform">
            <Field label="Site Name" hint="Displayed in the browser tab and emails">
              <TextInput value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="TalentBridge" />
            </Field>
            <Field label="Tagline" hint="Short description shown on the homepage">
              <TextInput value={siteTagline} onChange={(e) => setSiteTagline(e.target.value)} placeholder="Find your next opportunity" />
            </Field>
            <Field label="Site URL" hint="The canonical URL of your platform">
              <TextInput value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)} placeholder="https://talentbridge.io" />
            </Field>
            <Field label="Support Email" hint="Users will see this for help requests">
              <TextInput value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} type="email" placeholder="support@talentbridge.io" />
            </Field>
            <Field label="Timezone">
              <SelectInput value={timezone} onChange={setTimezone} options={["UTC-08:00 Pacific", "UTC-07:00 Mountain", "UTC-06:00 Central", "UTC-05:00 Eastern", "UTC+00:00 London", "UTC+01:00 Paris", "UTC+05:30 India", "UTC+08:00 Singapore", "UTC+09:00 Tokyo"]} />
            </Field>
            <Field label="Language">
              <SelectInput value={language} onChange={setLanguage} options={["English (US)", "English (UK)", "Spanish", "French", "German", "Japanese", "Hindi"]} />
            </Field>
            <Field label="Maintenance Mode" hint="Takes the site offline for all non-admin users">
              <div className="flex items-center gap-3">
                <Toggle value={maintenanceMode} onChange={setMaintenance} />
                <span className={`text-sm font-medium ${maintenanceMode ? "text-amber-600" : "text-[#6B7C93]"}`}>
                  {maintenanceMode ? "Site is offline for users" : "Site is live"}
                </span>
              </div>
            </Field>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("general")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.general ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.general ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── PROFILE ───────────────────────────────────────────────────
      case "profile": return (
        <>
          <Card title="Admin Profile" description="Update your personal account information">
            {/* Avatar */}
            <div className="flex items-center gap-5 pb-5 mb-1 border-b border-[#F4F6F9]">
              <div className={`w-16 h-16 ${avatarColor} rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-md shrink-0`}>
                {(firstName[0] ?? "A")}{(lastName[0] ?? "D")}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1E3A5F]">Profile Avatar</p>
                <p className="text-xs text-[#6B7C93] mb-3">Initials are generated from your name</p>
                <div className="flex gap-2">
                  {["bg-[#2E86DE]", "bg-[#635BFF]", "bg-[#14B8A6]", "bg-[#F24E1E]", "bg-[#1E3A5F]", "bg-[#EC4899]"].map((c) => (
                    <button key={c} onClick={() => setAvatarColor(c)}
                      className={`w-7 h-7 ${c} rounded-lg transition-all ${avatarColor === c ? "ring-2 ring-offset-2 ring-[#2E86DE] scale-110" : "hover:scale-105"}`} />
                  ))}
                </div>
              </div>
            </div>

            <Field label="First Name">
              <TextInput value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Admin" />
            </Field>
            <Field label="Last Name">
              <TextInput value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="User" />
            </Field>
            <Field label="Email Address">
              <TextInput value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} type="email" placeholder="admin@talentbridge.io" />
            </Field>
            <Field label="Phone Number" hint="Optional — used for 2FA and account recovery">
              <TextInput value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0001" />
            </Field>
            <Field label="Bio" hint="Short description of your role">
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Platform administrator…" rows={3}
                className="w-full border border-[#D8E2EE] rounded-xl px-4 py-2.5 text-sm text-[#1E3A5F] placeholder-[#aab8cb] outline-none focus:border-[#2E86DE] focus:ring-2 focus:ring-[#2E86DE]/20 resize-none transition-all" />
            </Field>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("profile")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.profile ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.profile ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── NOTIFICATIONS ─────────────────────────────────────────────
      case "notifications": return (
        <>
          <Card title="Platform Alerts" description="Choose which events trigger a notification">
            {[
              { label: "New User Registration",    hint: "Notify when a new user signs up",            val: notifNewUser,    set: setNotifNewUser    },
              { label: "New Application",          hint: "Notify when a job application is submitted", val: notifNewApp,     set: setNotifNewApp     },
              { label: "New Job Posted",           hint: "Notify when a company posts a new job",      val: notifNewJob,     set: setNotifNewJob     },
              { label: "New Company Registered",   hint: "Notify when a company creates an account",  val: notifNewCompany, set: setNotifNewCompany },
              { label: "Weekly Summary Report",    hint: "Receive a digest every Monday morning",      val: notifWeeklyReport, set: setNotifWeekly   },
              { label: "Security Alerts",          hint: "Login from new device or suspicious activity", val: notifSecurity, set: setNotifSecurity  },
            ].map(({ label, hint, val, set }) => (
              <Field key={label} label={label} hint={hint}>
                <Toggle value={val} onChange={set} />
              </Field>
            ))}
          </Card>

          <Card title="Delivery Channels" description="How you want to receive notifications">
            <Field label="Email Notifications" hint="Receive alerts to your admin email">
              <Toggle value={notifEmail} onChange={setNotifEmail} />
            </Field>
            <Field label="Browser Push Notifications" hint="Requires permission in your browser">
              <Toggle value={notifBrowser} onChange={setNotifBrowser} />
            </Field>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("notifications")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.notifications ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.notifications ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── SECURITY ──────────────────────────────────────────────────
      case "security": return (
        <>
          <Card title="Account Security" description="Protect your admin account">
            <Field label="Two-Factor Authentication" hint="Require a verification code on every login">
              <div className="flex items-center gap-3">
                <Toggle value={twoFactor} onChange={setTwoFactor} />
                <span className={`text-sm font-medium ${twoFactor ? "text-emerald-600" : "text-[#6B7C93]"}`}>
                  {twoFactor ? "Enabled" : "Disabled"}
                </span>
                {!twoFactor && (
                  <span className="text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200 px-2 py-0.5 rounded-full">Recommended</span>
                )}
              </div>
            </Field>
            <Field label="Session Timeout" hint="Automatically log out after inactivity">
              <SelectInput value={sessionTimeout} onChange={setSessionTimeout} options={["15 minutes", "30 minutes", "1 hour", "4 hours", "8 hours", "Never"]} />
            </Field>
            <Field label="Login Alerts" hint="Email when a new device logs into this account">
              <Toggle value={loginAlerts} onChange={setLoginAlerts} />
            </Field>
          </Card>

          <Card title="Change Password" description="Use a strong, unique password">
            <Field label="Current Password">
              <TextInput type="password" value={pwCurrent} onChange={(e) => setPwCurrent(e.target.value)} placeholder="Enter current password" />
            </Field>
            <Field label="New Password">
              <TextInput type="password" value={pwNew} onChange={(e) => setPwNew(e.target.value)} placeholder="Min. 8 characters" />
            </Field>
            <Field label="Confirm Password">
              <TextInput type="password" value={pwConfirm} onChange={(e) => setPwConfirm(e.target.value)} placeholder="Repeat new password" />
              {pwNew && pwConfirm && pwNew !== pwConfirm && (
                <p className="text-xs text-red-500 mt-1.5">Passwords do not match</p>
              )}
            </Field>
          </Card>

          <Card title="Active Sessions" description="Devices currently logged into your account">
            {[
              { device: "Chrome · Windows 11", location: "New York, NY", time: "Active now",   current: true  },
              { device: "Safari · macOS",       location: "San Francisco, CA", time: "2h ago", current: false },
              { device: "Mobile · iOS 18",      location: "Austin, TX",    time: "1d ago",     current: false },
            ].map((s, i) => (
              <div key={i} className={`flex items-center justify-between py-3.5 ${i < 2 ? "border-b border-[#F4F6F9]" : ""}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${s.current ? "bg-[#EBF4FF]" : "bg-[#F4F6F9]"}`}>
                    {s.device.includes("Mobile") ? "📱" : "💻"}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1E3A5F] flex items-center gap-2">
                      {s.device}
                      {s.current && <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded-full">This device</span>}
                    </div>
                    <div className="text-xs text-[#6B7C93]">{s.location} · {s.time}</div>
                  </div>
                </div>
                {!s.current && (
                  <button onClick={() => showToast("Session revoked.")} className="text-xs text-red-400 hover:text-red-600 font-semibold border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-xl transition-all">
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </Card>

          <div className="flex justify-end gap-3">
            <button
              onClick={handleChangePassword}
              disabled={!pwCurrent || !pwNew || !pwConfirm || pwNew !== pwConfirm}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-[#D8E2EE] text-[#6B7C93] hover:bg-[#F4F6F9] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Update Password
            </button>
            <button onClick={() => handleSave("security")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.security ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.security ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── APPEARANCE ────────────────────────────────────────────────
      case "appearance": return (
        <>
          <Card title="Theme & Display" description="Customize the look of your admin panel">
            <Field label="Accent Color" hint="Primary brand color used throughout the interface">
              <div className="flex items-center gap-3">
                <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)}
                  className="w-10 h-10 rounded-xl border border-[#D8E2EE] cursor-pointer p-0.5 bg-white" />
                <span className="text-sm font-mono text-[#1E3A5F] border border-[#D8E2EE] bg-[#F4F6F9] px-3 py-1.5 rounded-lg">{accentColor}</span>
                <button onClick={() => setAccentColor("#2E86DE")} className="text-xs text-[#6B7C93] hover:text-[#2E86DE] border border-[#D8E2EE] px-3 py-1.5 rounded-lg hover:border-[#2E86DE] transition-all">
                  Reset
                </button>
              </div>
            </Field>
            <Field label="Sidebar Style" hint="Visual style of the left navigation">
              <div className="flex gap-3">
                {["Gradient", "Solid", "Minimal"].map((style) => (
                  <button key={style} onClick={() => setSidebarStyle(style)}
                    className={`flex-1 py-2.5 text-sm font-semibold border rounded-xl transition-all
                      ${sidebarStyle === style ? "bg-[#2E86DE] text-white border-[#2E86DE] shadow-md shadow-[#2E86DE]/20" : "border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE]"}`}>
                    {style}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Compact Mode" hint="Reduce spacing for denser information display">
              <Toggle value={compactMode} onChange={setCompactMode} />
            </Field>
            <Field label="UI Animations" hint="Smooth transitions and hover effects">
              <Toggle value={animationsOn} onChange={setAnimationsOn} />
            </Field>
          </Card>

          {/* Preview */}
          <Card title="Live Preview" description="See how your settings will apply">
            <div className="rounded-2xl overflow-hidden border border-[#D8E2EE]">
              <div className="h-2" style={{ backgroundColor: accentColor }} />
              <div className="flex">
                <div className="w-36 bg-linear-to-b from-[#1E3A5F] to-[#0f2240] p-3 flex flex-col gap-1.5">
                  {["Dashboard", "Jobs", "Users"].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium ${i === 0 ? "text-white" : "text-white/40"}`}
                      style={i === 0 ? { backgroundColor: accentColor } : {}}>
                      <span className="w-3 h-3 rounded-sm shrink-0" style={i === 0 ? { backgroundColor: "rgba(255,255,255,0.3)" } : { backgroundColor: "rgba(255,255,255,0.1)" }} />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex-1 bg-[#F4F6F9] p-3 flex flex-col gap-2">
                  <div className="h-2 w-32 bg-[#D8E2EE] rounded-full" />
                  <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="bg-white border border-[#D8E2EE] rounded-xl p-2">
                        <div className="w-5 h-5 rounded-lg mb-1.5" style={{ backgroundColor: accentColor, opacity: 0.2 }} />
                        <div className="h-2 w-10 bg-[#D8E2EE] rounded-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("appearance")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.appearance ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.appearance ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── EMAIL ─────────────────────────────────────────────────────
      case "email": return (
        <>
          <Card title="SMTP Configuration" description="Outgoing email server settings">
            <Field label="SMTP Host">
              <TextInput value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} placeholder="smtp.sendgrid.net" />
            </Field>
            <Field label="SMTP Port">
              <TextInput value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} placeholder="587" />
            </Field>
            <Field label="SMTP Username">
              <TextInput value={smtpUser} onChange={(e) => setSmtpUser(e.target.value)} placeholder="apikey" />
            </Field>
            <Field label="SMTP Password" hint="Stored encrypted">
              <TextInput type="password" value={smtpPass} onChange={(e) => setSmtpPass(e.target.value)} placeholder="••••••••••••" />
            </Field>
            <Field label="From Name" hint="Name that appears in the sender field">
              <TextInput value={fromName} onChange={(e) => setFromName(e.target.value)} placeholder="TalentBridge" />
            </Field>
            <Field label="From Email">
              <TextInput value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} type="email" placeholder="noreply@talentbridge.io" />
            </Field>
          </Card>

          <Card title="Test Email" description="Send a test to verify your SMTP settings">
            <div className="flex items-center gap-3">
              <input type="email" placeholder="Enter test recipient email…" className="flex-1 border border-[#D8E2EE] rounded-xl px-4 py-2.5 text-sm text-[#1E3A5F] placeholder-[#aab8cb] outline-none focus:border-[#2E86DE] focus:ring-2 focus:ring-[#2E86DE]/20 transition-all" />
              <button onClick={() => showToast("Test email sent.")} className="shrink-0 px-4 py-2.5 text-sm font-semibold bg-[#F4F6F9] border border-[#D8E2EE] text-[#1E3A5F] rounded-xl hover:bg-[#EBF4FF] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                Send Test
              </button>
            </div>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("email")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.email ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.email ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── INTEGRATIONS ──────────────────────────────────────────────
      case "integrations": return (
        <>
          <Card title="OAuth Providers" description="Allow users to sign in with third-party accounts">
            {[
              { label: "Google",   icon: "🟥", hint: "Sign in with Google OAuth 2.0",          val: googleEnabled,   set: setGoogle   },
              { label: "LinkedIn", icon: "🟦", hint: "Sign in with LinkedIn account",           val: linkedinEnabled, set: setLinkedIn },
              { label: "GitHub",   icon: "⬛", hint: "Sign in with GitHub — good for devs",     val: githubEnabled,   set: setGithub   },
            ].map(({ label, icon, hint, val, set }) => (
              <Field key={label} label={`${icon} ${label}`} hint={hint}>
                <div className="flex items-center gap-3">
                  <Toggle value={val} onChange={set} />
                  <span className={`text-sm font-medium ${val ? "text-emerald-600" : "text-[#6B7C93]"}`}>
                    {val ? "Connected" : "Disabled"}
                  </span>
                </div>
              </Field>
            ))}
          </Card>

          <Card title="Analytics" description="Track platform usage and performance">
            <Field label="Google Analytics ID" hint="Paste your GA4 Measurement ID">
              <TextInput value={analyticsId} onChange={(e) => setAnalyticsId(e.target.value)} placeholder="G-XXXXXXXXXX" />
            </Field>
          </Card>

          <Card title="Payments" description="Configure Stripe for premium job listings">
            <Field label="Stripe Publishable Key" hint="Used for client-side payment forms">
              <TextInput value={stripeKey} onChange={(e) => setStripeKey(e.target.value)} placeholder="pk_live_..." />
            </Field>
            <Field label="Stripe Secret Key" hint="Server-side key — keep confidential">
              <TextInput type="password" value="sk_live_••••••••••••••••••••" disabled />
            </Field>
          </Card>

          <div className="flex justify-end">
            <button onClick={() => handleSave("integrations")} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md
              ${saved.integrations ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/30 hover:-translate-y-0.5"}`}>
              {saved.integrations ? "✓ Saved" : "Save Changes"}
            </button>
          </div>
        </>
      );

      // ── DANGER ZONE ───────────────────────────────────────────────
      case "danger": return (
        <>
          <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 mb-5 flex items-center gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="text-sm font-bold text-red-700">Danger Zone</p>
              <p className="text-xs text-red-600 mt-0.5">Actions in this section are irreversible. Proceed with extreme caution.</p>
            </div>
          </div>

          {[
            {
              key: "cache",
              icon: "🗑",
              title: "Clear Application Cache",
              desc: "Purge all cached data including page caches, search indexes, and temporary files. The platform may be slower for a few minutes after.",
              btnLabel: "Clear Cache",
              btnStyle: "border border-amber-300 text-amber-700 hover:bg-amber-50",
            },
            {
              key: "data",
              icon: "📦",
              title: "Export All Data",
              desc: "Download a full JSON/CSV export of all users, companies, job listings, and applications. May take a few minutes for large datasets.",
              btnLabel: "Export Data",
              btnStyle: "border border-[#D8E2EE] text-[#1E3A5F] hover:bg-[#F4F6F9]",
            },
            {
              key: "account",
              icon: "💥",
              title: "Delete Admin Account",
              desc: "Permanently delete your admin account. You will lose access to the platform immediately. This action cannot be undone.",
              btnLabel: "Delete Account",
              btnStyle: "border border-red-300 text-red-600 hover:bg-red-50",
            },
          ].map(({ key, icon, title, desc, btnLabel, btnStyle }) => (
            <div key={key} className="bg-white border border-[#D8E2EE] rounded-2xl p-5 mb-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F4F6F9] rounded-xl flex items-center justify-center text-lg shrink-0">{icon}</div>
                <div>
                  <h3 className="text-sm font-bold text-[#1E3A5F]">{title}</h3>
                  <p className="text-xs text-[#6B7C93] mt-0.5 max-w-md leading-relaxed">{desc}</p>
                </div>
              </div>
              <button
                onClick={() => setDangerModal(key)}
                className={`shrink-0 px-4 py-2.5 text-sm font-semibold border rounded-xl transition-all ${btnStyle}`}
              >
                {btnLabel}
              </button>
            </div>
          ))}
        </>
      );

      default: return null;
    }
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
        <nav className="flex-1 py-4 space-y-1 px-2">
          {SIDEBAR_ITEMS.map(({ icon, label, path }) => (
            <button key={label} onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
                ${activeNav === label ? "bg-[#2E86DE] text-white shadow-lg shadow-[#2E86DE]/30" : "text-white/50 hover:bg-white/10 hover:text-white"}`}>
              <span className="text-base shrink-0">{icon}</span>
              {sidebarOpen && <span className="text-sm font-medium whitespace-nowrap">{label}</span>}
            </button>
          ))}
        </nav>
        <div className={`p-3 border-t border-white/10 ${sidebarOpen ? "flex items-center gap-3" : "flex justify-center"}`}>
          <div className={`w-8 h-8 ${avatarColor} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>
            {firstName[0]}{lastName[0]}
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{firstName} {lastName}</div>
              <div className="text-white/40 text-[10px] truncate">{adminEmail}</div>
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
              <span className="text-[#6B7C93]">Admin</span>
              <svg className="w-3.5 h-3.5 text-[#D8E2EE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              <span className="text-[#6B7C93]">Settings</span>
              <svg className="w-3.5 h-3.5 text-[#D8E2EE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              <span className="font-semibold text-[#1E3A5F]">{SECTIONS.find((s) => s.id === activeSection)?.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-[#D8E2EE] text-[#6B7C93] hover:border-[#2E86DE] hover:text-[#2E86DE] transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2E86DE] text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-72 bg-white border border-[#D8E2EE] rounded-2xl shadow-xl shadow-black/10 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#D8E2EE] flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1E3A5F]">Notifications</span>
                    <span className="text-xs text-[#2E86DE] font-medium cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  {[
                    { icon: "⚙️", text: "Settings were last updated",         time: "1h ago",  color: "bg-[#EBF4FF]"  },
                    { icon: "🔒", text: "New login from Chrome · Windows 11", time: "3h ago",  color: "bg-amber-50"    },
                    { icon: "✅", text: "SMTP test passed successfully",       time: "1d ago",  color: "bg-emerald-50"  },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-[#F4F6F9] transition-colors cursor-pointer border-b border-[#F4F6F9] last:border-0">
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
            <div className={`w-9 h-9 ${avatarColor} rounded-xl flex items-center justify-center text-white text-xs font-bold cursor-pointer`}>
              {firstName[0]}{lastName[0]}
            </div>
          </div>
        </header>

        {/* ── Content ── */}
        <main className="flex-1 p-6 overflow-y-auto">

          {/* Toast */}
          {toast && (
            <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold transition-all duration-300
              ${toast.type === "error" ? "bg-red-500 text-white" : "bg-emerald-500 text-white"}`}>
              <span>{toast.type === "error" ? "✕" : "✓"}</span>
              {toast.msg}
            </div>
          )}

          {/* Page header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#1E3A5F]">Settings</h1>
            <p className="text-[#6B7C93] text-sm mt-0.5">Manage your platform configuration and preferences</p>
          </div>

          {/* ── 2-col layout ── */}
          <div className="flex gap-6 items-start">

            {/* Settings Nav */}
            <nav className="w-52 shrink-0 bg-white rounded-2xl border border-[#D8E2EE] overflow-hidden shadow-sm sticky top-24">
              {SECTIONS.map(({ id, icon, label }) => (
                <button
                  key={id}
                  onClick={() => setSection(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-all text-sm border-b border-[#F4F6F9] last:border-0
                    ${activeSection === id
                      ? "bg-[#EBF4FF] text-[#2E86DE] font-semibold border-l-2 border-l-[#2E86DE]"
                      : "text-[#6B7C93] hover:bg-[#F4F6F9] hover:text-[#1E3A5F] font-medium"
                    } ${id === "danger" ? "text-red-500 hover:bg-red-50 hover:text-red-600" : ""}`}
                >
                  <span className="text-base">{icon}</span>
                  {label}
                </button>
              ))}
            </nav>

            {/* Section Content */}
            <div className="flex-1 min-w-0">
              {renderSection()}
            </div>
          </div>
        </main>

        {/* ── Footer ── */}
        <footer className="bg-white border-t border-[#D8E2EE] px-6 py-4 flex items-center justify-between text-xs text-[#6B7C93]">
          <span>© 2026 TalentBridge Admin · All rights reserved</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#2E86DE] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#2E86DE] transition-colors">Terms</a>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
              All systems operational
            </span>
          </div>
        </footer>
      </div>

      {/* ══ DANGER CONFIRM ═══════════════════════════════════════════ */}
      {dangerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
              {dangerModal === "cache" ? "🗑" : dangerModal === "data" ? "📦" : "💥"}
            </div>
            <h3 className="font-bold text-[#1E3A5F] mb-2">
              {dangerModal === "cache" ? "Clear Cache?" : dangerModal === "data" ? "Export All Data?" : "Delete Account?"}
            </h3>
            <p className="text-sm text-[#6B7C93] mb-6">
              {dangerModal === "cache"
                ? "This will purge all cached data. The platform may be slower for a few minutes."
                : dangerModal === "data"
                ? "A full export will be prepared and sent to your admin email."
                : "Your admin account will be permanently deleted. This cannot be undone."}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDangerModal(null)} className="flex-1 py-2.5 text-sm font-semibold text-[#6B7C93] border border-[#D8E2EE] rounded-xl hover:bg-[#F4F6F9] transition-all">
                Cancel
              </button>
              <button
                onClick={() => { setDangerModal(null); showToast(dangerModal === "data" ? "Export started — check your email." : dangerModal === "cache" ? "Cache cleared." : "Account deleted.", dangerModal === "account" ? "error" : "success"); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-md ${dangerModal === "account" ? "bg-red-500 hover:bg-red-600 text-white shadow-red-200" : "bg-[#2E86DE] hover:bg-[#1a6cbf] text-white shadow-[#2E86DE]/20"}`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
