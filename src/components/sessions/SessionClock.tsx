import React, { useState, useEffect } from 'react';
import { useTrading } from '../../context/TradingContext';
import {
  Lock,
  Unlock,
  Sparkles,
  Zap,
  Globe,
  Clock,
  Sun,
  Moon,
  TrendingUp,
  Activity
} from 'lucide-react';

interface TimezoneOption {
  label: string;
  value: string;
  offsetHours: number; // Offset relative to UTC in decimal hours
}

const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { label: 'Kolkata (GMT +5:30)', value: 'Asia/Kolkata', offsetHours: 5.5 },
  { label: 'UTC / GMT (+0:00)', value: 'UTC', offsetHours: 0 },
  { label: 'London (BST UTC +1)', value: 'Europe/London', offsetHours: 1 },
  { label: 'New York (EDT UTC -4)', value: 'America/New_York', offsetHours: -4 },
  { label: 'Tokyo (JST UTC +9)', value: 'Asia/Tokyo', offsetHours: 9 },
  { label: 'Sydney (AEST UTC +10)', value: 'Australia/Sydney', offsetHours: 10 },
  { label: 'Dubai (GST UTC +4)', value: 'Asia/Dubai', offsetHours: 4 },
  { label: 'Singapore (SGT UTC +8)', value: 'Asia/Singapore', offsetHours: 8 }
];

interface ForexSessionDef {
  id: string;
  name: string;
  city: string;
  flag: string;
  startGmt: number; // 0 to 24
  endGmt: number;   // 0 to 24
  color: string;
  textColor: string;
  badgeOpenBg: string;
  utcOffset: number; // Session home timezone UTC offset
  tzAbbrev: string;
}

const FOREX_SESSIONS: ForexSessionDef[] = [
  {
    id: 'sydney',
    name: 'Sydney',
    city: 'Sydney',
    flag: '🇦🇺',
    startGmt: 22,
    endGmt: 7,
    color: '#3562D8', // BabyPips Royal Blue
    textColor: '#3562D8',
    badgeOpenBg: 'rgba(53, 98, 216, 0.15)',
    utcOffset: 10,
    tzAbbrev: 'AEST (UTC +10)'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    city: 'Tokyo',
    flag: '🇯🇵',
    startGmt: 0,
    endGmt: 9,
    color: '#A1007A', // BabyPips Deep Magenta
    textColor: '#A1007A',
    badgeOpenBg: 'rgba(161, 0, 122, 0.15)',
    utcOffset: 9,
    tzAbbrev: 'JST (UTC +9)'
  },
  {
    id: 'london',
    name: 'London',
    city: 'London',
    flag: '🇬🇧',
    startGmt: 8,
    endGmt: 17,
    color: '#2196F3', // BabyPips Bright Blue
    textColor: '#2196F3',
    badgeOpenBg: 'rgba(33, 150, 243, 0.15)',
    utcOffset: 1,
    tzAbbrev: 'BST (UTC +1)'
  },
  {
    id: 'new_york',
    name: 'New York',
    city: 'New York',
    flag: '🇺🇸',
    startGmt: 13,
    endGmt: 22,
    color: '#4CAF50', // BabyPips Vibrant Green
    textColor: '#4CAF50',
    badgeOpenBg: 'rgba(76, 175, 80, 0.15)',
    utcOffset: -4,
    tzAbbrev: 'EDT (UTC -4)'
  }
];

export const SessionClock: React.FC = () => {
  const { sessionLockActive, setSessionLockActive, theme } = useTrading();
  const isLight = theme === 'light';

  // Selected Timezone (Default: Kolkata GMT +5:30)
  const [selectedTz, setSelectedTz] = useState<TimezoneOption>(TIMEZONE_OPTIONS[0]);
  const [is24Hour, setIs24Hour] = useState<boolean>(false);
  const [now, setNow] = useState<Date>(new Date());

  // Update live clock every second
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute Current Time in UTC
  const utcHourDecimal = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;

  // Compute Current Time in Selected Timezone
  const selectedLocalHourDecimal = (utcHourDecimal + selectedTz.offsetHours + 24) % 24;

  // Format time for floating pin badge
  const formatLocalPinTime = (): { timeStr: string; dayStr: string } => {
    const totalMinutes = Math.floor(selectedLocalHourDecimal * 60);
    let hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    // Day calculation taking offset into account
    const localDate = new Date(now.getTime() + selectedTz.offsetHours * 3600000);
    const dayStr = dayNames[localDate.getUTCDay()];

    let timeStr = '';
    if (is24Hour) {
      const hh = hrs.toString().padStart(2, '0');
      const mm = mins.toString().padStart(2, '0');
      timeStr = `${hh}:${mm}`;
    } else {
      const ampm = hrs >= 12 ? 'pm' : 'am';
      hrs = hrs % 12 || 12;
      const mm = mins.toString().padStart(2, '0');
      timeStr = `${hrs}:${mm} ${ampm}`;
    }

    return { timeStr, dayStr };
  };

  // Format local city time for each session card
  const formatCityTime = (offsetHours: number): { timeStr: string; dateStr: string } => {
    // now.getTime() is already UTC epoch milliseconds
    const cityDate = new Date(now.getTime() + offsetHours * 3600000);
    const utcHours = cityDate.getUTCHours();
    const utcMins = cityDate.getUTCMinutes();

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const dayName = dayNames[cityDate.getUTCDay()];
    const monthName = monthNames[cityDate.getUTCMonth()];
    const dateNum = cityDate.getUTCDate();
    let suffix = 'th';
    if (dateNum === 1 || dateNum === 31) suffix = 'st';
    else if (dateNum === 2) suffix = 'nd';
    else if (dateNum === 3) suffix = 'rd';

    let timeStr = '';
    if (is24Hour) {
      timeStr = `${utcHours.toString().padStart(2, '0')}:${utcMins.toString().padStart(2, '0')}`;
    } else {
      const ampm = utcHours >= 12 ? 'pm' : 'am';
      const h12 = utcHours % 12 || 12;
      timeStr = `${h12}:${utcMins.toString().padStart(2, '0')} ${ampm}`;
    }

    const dateStr = `${dayName} ${monthName}. ${dateNum}${suffix}`;
    return { timeStr, dateStr };
  };

  // Check if session is open currently in UTC
  const isSessionOpen = (session: ForexSessionDef): boolean => {
    if (session.startGmt < session.endGmt) {
      return utcHourDecimal >= session.startGmt && utcHourDecimal < session.endGmt;
    } else {
      // Crosses midnight UTC (e.g., Sydney 22:00 to 07:00)
      return utcHourDecimal >= session.startGmt || utcHourDecimal < session.endGmt;
    }
  };

  // Calculate session bar segments on 24h timeline for selected timezone
  const getSessionBarSegments = (session: ForexSessionDef) => {
    const startLocal = (session.startGmt + selectedTz.offsetHours + 24) % 24;
    const endLocal = (session.endGmt + selectedTz.offsetHours + 24) % 24;

    if (startLocal < endLocal) {
      const left = (startLocal / 24) * 100;
      const width = ((endLocal - startLocal) / 24) * 100;
      return [{ left: `${left}%`, width: `${width}%` }];
    } else {
      // Split into two bars (wrap around midnight)
      const width1 = ((24 - startLocal) / 24) * 100;
      const left1 = (startLocal / 24) * 100;
      const width2 = (endLocal / 24) * 100;
      const left2 = 0;
      return [
        { left: `${left1}%`, width: `${width1}%` },
        { left: `${left2}%`, width: `${width2}%` }
      ];
    }
  };

  // Dynamic Forex Volume / Liquidity level indicator at current time
  const getVolumeLevelAtTime = (): { level: 'High' | 'Medium' | 'Low'; color: string } => {
    const openLondon = isSessionOpen(FOREX_SESSIONS[2]);
    const openNY = isSessionOpen(FOREX_SESSIONS[3]);
    const openTokyo = isSessionOpen(FOREX_SESSIONS[1]);

    if (openLondon && openNY) {
      return { level: 'High', color: '#4CAF50' };
    } else if (openLondon || openNY) {
      return { level: 'High', color: '#2196F3' };
    } else if (openTokyo) {
      return { level: 'Medium', color: '#EAB308' };
    } else {
      return { level: 'Low', color: '#94A3B8' };
    }
  };

  const currentVolume = getVolumeLevelAtTime();
  const currentPointerPercent = (selectedLocalHourDecimal / 24) * 100;

  // Render 24 hour tick labels based on selected timezone
  const renderTimeTicks = () => {
    const ticks = [];
    for (let h = 0; h <= 24; h += 1) {
      if (h === 24) continue;
      let label = '';
      if (is24Hour) {
        label = h.toString();
      } else {
        if (h === 0 || h === 24) label = '12';
        else if (h > 12) label = (h - 12).toString();
        else label = h.toString();
      }
      ticks.push(
        <div key={h} className="flex-1 text-center font-mono text-[11px] text-slate-400 font-bold select-none">
          {label}
        </div>
      );
    }
    return ticks;
  };

  const bgCard = isLight ? '#FFFFFF' : '#0D111A';
  const borderCard = isLight ? '#E2E8F0' : 'rgba(255, 255, 255, 0.08)';
  const textPrimary = isLight ? '#0F172A' : '#F8FAFC';
  const pinTimeInfo = formatLocalPinTime();

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6" style={{ background: isLight ? '#F1F5F9' : '#06090E', color: textPrimary }}>
      
      {/* Forex Market Converter Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-2xl border shadow-sm" style={{ background: bgCard, borderColor: borderCard }}>
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-400">
              <Globe className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold font-heading tracking-tight" style={{ color: textPrimary }}>
                Forex Market Time Zone Converter
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Learn more about <span className="underline text-purple-400 cursor-pointer">Forex Market Hours</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Header Controls: Timezone Dropdown Box & Switches */}
        <div className="flex flex-wrap items-center gap-3">
          {/* BabyPips Purple Timezone Selector Box */}
          <div className="flex items-center gap-2.5 bg-[#7038D6] text-white px-3.5 py-2 rounded-xl shadow-md">
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-purple-200 tracking-wider uppercase">TIMEZONE</span>
              <select
                value={selectedTz.value}
                onChange={(e) => {
                  const found = TIMEZONE_OPTIONS.find(t => t.value === e.target.value);
                  if (found) setSelectedTz(found);
                }}
                className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer pr-1"
              >
                {TIMEZONE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 24 Hour Time Toggle */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 dark:bg-black/40 border border-white/10 px-3.5 py-2 rounded-xl">
            <span className="text-xs font-bold text-slate-300">24 Hour Time</span>
            <button
              onClick={() => setIs24Hour(!is24Hour)}
              className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                is24Hour ? 'bg-[#7038D6]' : 'bg-slate-700'
              }`}
            >
              <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                is24Hour ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Session Lock Toggle */}
          <button
            onClick={() => setSessionLockActive(!sessionLockActive)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border ${
              sessionLockActive
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-[0_0_15px_rgba(0,242,157,0.3)]'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {sessionLockActive ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            <span>{sessionLockActive ? 'SESSION LOCK: ACTIVE' : 'SESSION LOCK: OFF'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive 24-Hour Visual Session Converter Grid */}
      <div className="p-6 rounded-2xl border relative overflow-hidden shadow-lg space-y-6" style={{ background: bgCard, borderColor: borderCard }}>
        
        {/* Timeline Top Axis & Sun/Moon Weather Icons */}
        <div className="flex items-center">
          <div className="w-48 md:w-56 shrink-0 pr-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">SESSION / CITY</span>
          </div>
          <div className="flex-1 flex justify-between items-center px-1 text-slate-500">
            <div className="flex items-center gap-1.5 text-amber-400/80 text-xs font-medium">
              <Sun className="w-4 h-4" />
              <span>Day (06:00 - 18:00)</span>
            </div>
            <div className="flex items-center gap-1.5 text-indigo-400/80 text-xs font-medium">
              <Moon className="w-4 h-4" />
              <span>Night (18:00 - 06:00)</span>
            </div>
          </div>
        </div>

        {/* Timeline Axis & Sessions Outer Container */}
        <div className="relative pt-10 pb-2">
          
          {/* Top Row: Time Ticks Scale */}
          <div className="flex items-center mb-4">
            <div className="w-48 md:w-56 shrink-0" />
            <div className="flex-1 flex items-center border-b border-white/10 pb-2">
              {renderTimeTicks()}
            </div>
          </div>

          {/* FOREX SESSIONS ROWS */}
          <div className="space-y-6 relative z-10">
            {FOREX_SESSIONS.map(session => {
              const openNow = isSessionOpen(session);
              const cityTime = formatCityTime(session.utcOffset);
              const segments = getSessionBarSegments(session);

              return (
                <div key={session.id} className="relative flex flex-col space-y-1">
                  
                  {/* Row Top Status Title Text (Matching BabyPips exact label above bar) */}
                  <div className="flex items-center">
                    <div className="w-48 md:w-56 shrink-0 flex items-center gap-3 pr-4">
                      <span className="text-2xl">{session.flag}</span>
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: textPrimary }}>{session.name}</h3>
                        <p className="text-[11px] font-mono font-bold" style={{ color: session.textColor }}>
                          {cityTime.timeStr}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          {cityTime.dateStr} {session.tzAbbrev}
                        </p>
                      </div>
                    </div>

                    {/* Above Bar Label Text */}
                    <div className="flex-1">
                      <span className="text-[11px] font-bold font-mono tracking-wider uppercase block" style={{ color: session.textColor }}>
                        {openNow ? `${session.name.toUpperCase()} SESSION OPEN` : `${session.name.toUpperCase()} SESSION CLOSED`}
                      </span>
                    </div>
                  </div>

                  {/* Right Timeline Bar Track */}
                  <div className="flex items-center">
                    <div className="w-48 md:w-56 shrink-0" />
                    <div className="flex-1 h-9 bg-slate-900/40 dark:bg-black/30 rounded-lg relative border border-white/5 overflow-hidden flex items-center">
                      
                      {/* Background Grid Lines for Hours */}
                      <div className="absolute inset-0 flex pointer-events-none opacity-20">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div key={i} className="flex-1 border-r border-slate-700" />
                        ))}
                      </div>

                      {/* Session Bar Segments */}
                      {segments.map((seg, idx) => (
                        <div
                          key={idx}
                          className="absolute h-7 rounded-md transition-all duration-300 flex items-center px-3 shadow-md"
                          style={{
                            left: seg.left,
                            width: seg.width,
                            backgroundColor: session.color,
                            boxShadow: openNow ? `0 0 15px ${session.color}88` : 'none',
                            opacity: openNow ? 1 : 0.45
                          }}
                        />
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* FLOATING CURRENT TIME POINTER LINE & PURPLE BADGE ALIGNED INSIDE TIMELINE TRACK */}
          <div className="flex items-center absolute inset-0 pointer-events-none z-30">
            <div className="w-48 md:w-56 shrink-0" />
            <div className="flex-1 h-full relative">
              <div
                className="absolute top-0 bottom-0 transition-all duration-300 flex flex-col items-center -translate-x-1/2"
                style={{ left: `${currentPointerPercent}%` }}
              >
                {/* Floating Purple Clock Pin Badge at Top (Matching BabyPips exact style) */}
                <div className="bg-[#7038D6] text-white shadow-[0_4px_20px_rgba(112,56,214,0.6)] px-3.5 py-2 rounded-2xl flex flex-col items-center border border-purple-400 -translate-y-9 relative">
                  {/* Clock Icon inside circle */}
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center mb-0.5">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-bold font-mono tracking-tight text-white whitespace-nowrap">
                    {pinTimeInfo.timeStr}
                  </span>
                  <span className="text-[10px] font-medium text-purple-200 whitespace-nowrap">
                    {pinTimeInfo.dayStr}
                  </span>

                  {/* Pin Tail Arrow */}
                  <div className="w-3 h-3 bg-[#7038D6] rotate-45 absolute -bottom-1.5 transform" />
                </div>

                {/* Vertical Purple Pointer Line */}
                <div className="w-1 flex-1 bg-[#7038D6] shadow-[0_0_12px_#7038D6]" />

                {/* Bottom Traffic Light Indicator Circle */}
                <div className="w-7 h-10 rounded-full bg-slate-900 border-2 border-purple-400 shadow-lg flex flex-col items-center justify-center p-1 gap-1 translate-y-1">
                  <div className={`w-2 h-2 rounded-full ${currentVolume.level === 'High' ? 'bg-emerald-400 shadow-[0_0_8px_#22C55E]' : 'bg-slate-700'}`} />
                  <div className={`w-2 h-2 rounded-full ${currentVolume.level === 'Medium' ? 'bg-amber-400 shadow-[0_0_8px_#EAB308]' : 'bg-slate-700'}`} />
                  <div className={`w-2 h-2 rounded-full ${currentVolume.level === 'Low' ? 'bg-slate-400' : 'bg-slate-700'}`} />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Trading Volume / Liquidity Curve Wave Chart */}
        <div className="pt-4 border-t border-white/10">
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-300">Trading Volume is usually high at this time of day.</span>
            </div>
            
            {/* Volume Status Badge Pill */}
            <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1 rounded-full border border-white/10">
              <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: currentVolume.color }} />
              <span className="text-xs font-bold font-mono uppercase" style={{ color: currentVolume.color }}>
                {currentVolume.level} Volume
              </span>
            </div>
          </div>

          {/* SVG Forex Volume Wave Chart */}
          <div className="flex items-center">
            <div className="w-48 md:w-56 shrink-0 pr-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">LIQUIDITY VOLUME</span>
            </div>
            <div className="flex-1 h-20 bg-slate-900/50 dark:bg-black/40 rounded-xl overflow-hidden border border-white/5 relative">
              <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full">
                <defs>
                  <linearGradient id="volGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#EAB308" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#2196F3" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Volume Area Fill */}
                <path
                  d="M 0 80 Q 150 75 250 85 T 400 30 T 600 20 T 800 70 T 1000 80 L 1000 100 L 0 100 Z"
                  fill="url(#volGradient)"
                />

                {/* Volume Contour Line */}
                <path
                  d="M 0 80 Q 150 75 250 85 T 400 30 T 600 20 T 800 70 T 1000 80"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* Institutional Killzones & Overlaps Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* London Open Killzone */}
        <div className="p-4 rounded-xl border border-sky-500/30 bg-sky-500/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              London Open Killzone
            </span>
            <span className="text-[10px] font-mono font-bold text-sky-300 bg-sky-500/20 px-2 py-0.5 rounded-full">
              08:00 - 10:00 UTC
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            European institutional banks open liquidity sweeps targeting Asian session Highs/Lows. Peak volatility for EUR/USD & GBP/USD.
          </p>
        </div>

        {/* London + NY Overlap */}
        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              London + NY Overlap
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full">
              13:00 - 17:00 UTC
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Highest daily Forex trading volume globally. Both London and New York liquidity desks operate simultaneously.
          </p>
        </div>

        {/* NY Silver Bullet Killzone */}
        <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              NY Silver Bullet
            </span>
            <span className="text-[10px] font-mono font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-full">
              14:00 - 15:00 UTC
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            ICT Silver Bullet 1-hour execution window. Precision Fair Value Gap (FVG) entries on S&P 500, Nasdaq & US Forex pairs.
          </p>
        </div>

        {/* Asian Range Accumulation */}
        <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <Moon className="w-4 h-4" />
              Asian Range Setup
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full">
              00:00 - 07:00 UTC
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Sydney and Tokyo consolidation phase. Establishes the Asian High and Low liquidity pools expanded during London open.
          </p>
        </div>

      </div>

    </div>
  );
};

