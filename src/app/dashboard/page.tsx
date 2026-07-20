"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell, LineChart, Line, PieChart, Pie } from "recharts";
import { ArrowLeft, Users, Activity, Target, Zap, Search, BarChart3, TrendingUp, DollarSign, PieChart as PieChartIcon, Terminal } from "lucide-react";
import Link from "next/link";
import { theme } from "@/lib/theme";

import { Canvas } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";

// --- 5. CYBER DECRYPT TEXT COMPONENT ---
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
const DecryptText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let iteration = 0;
    const totalIterations = 15;
    let intervalId: NodeJS.Timeout;

    const startDecrypt = () => {
      intervalId = setInterval(() => {
        setDisplayText((prev) => 
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) return char;
              if (char === " ") return " ";
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );
        
        if (iteration >= text.length) clearInterval(intervalId);
        iteration += 1;
      }, 50); // Speed of scramble
    };

    setTimeout(startDecrypt, delay);
    return () => clearInterval(intervalId);
  }, [text, delay]);

  return <span>{displayText || text.replace(/./g, '-')}</span>;
};

// --- 3. RAPID COUNT-UP COMPONENT ---
const parseValueAndSuffix = (str: string) => {
  const match = str.match(/^([\+\-\$]?)([\d\.]+)([a-zA-Z%]?)$/);
  if (!match) return { prefix: "", num: parseFloat(str) || 0, suffix: "" };
  return { prefix: match[1], num: parseFloat(match[2]), suffix: match[3] };
};

const CountUp = ({ valString }: { valString: string }) => {
  const [currentNum, setCurrentNum] = useState(0);
  const { prefix, num, suffix } = parseValueAndSuffix(valString);
  
  useEffect(() => {
    if (isNaN(num)) return;
    let start = 0;
    const duration = 1500; // 1.5s
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCurrentNum(start + (num - start) * easeProgress);
      
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [num]);

  // Format to correct decimal places based on original string
  const hasDecimals = valString.includes(".");
  const formatted = hasDecimals ? currentNum.toFixed(2) : Math.floor(currentNum).toString();
  // Strip trailing .00 if original was .1
  const cleanFormat = hasDecimals && formatted.endsWith('0') && !valString.endsWith('0') ? currentNum.toFixed(1) : formatted;

  return <span>{prefix}{isNaN(num) ? valString : cleanFormat}{suffix}</span>;
};

// --- 4. GLASSMORPHIC TOOLTIP ---
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-theme-void/80 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)]">
        <p className="text-theme-paper/60 uppercase text-[10px] tracking-widest mb-2 font-mono">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-3 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.fill }}></div>
            <span className="text-sm font-light text-white tracking-wider">{entry.name}:</span>
            <span className="text-sm font-mono text-white font-bold">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// --- 2. TERMINAL DATA STREAM ---
const TerminalStream = () => {
  const [logs, setLogs] = useState<string[]>(["> [SYS] Neural routing online..."]);
  
  useEffect(() => {
    const events = [
      "Optimizing cross-media nodes...",
      "Ingesting 4.2TB demographic packet...",
      "Resolving deduplication matrices...",
      "Syncing with Meta API endpoint...",
      "Bypassing cache for real-time fetch...",
      "Analyzing weekend broadcast spikes...",
      "Recalculating CPA vs ROAS...",
      "Dumping legacy ad logs..."
    ];
    
    const interval = setInterval(() => {
      const newLog = `> [NET] ${events[Math.floor(Math.random() * events.length)]}`;
      setLogs(prev => {
        const next = [...prev, newLog];
        if (next.length > 4) next.shift(); // Keep only last 4
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 w-[300px] bg-black/60 backdrop-blur-md border border-theme-ember/30 rounded-lg p-4 font-mono text-[10px] text-theme-ember shadow-[0_0_20px_-5px_rgba(255,106,61,0.2)]">
      <div className="flex items-center gap-2 mb-2 text-white/50 border-b border-white/10 pb-2">
        <Terminal size={12} /> Live Processing Feed
      </div>
      <div className="flex flex-col gap-1 overflow-hidden h-[60px]">
        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div 
              key={log + i} 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              className="truncate"
            >
              {log}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};


// --- SMART DEMO ENGINE ---
const generateDeterministicSeed = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash) || 1;
};

const getDemoData = (query: string) => {
  const normalizedQuery = query.toLowerCase().trim();
  
  if (normalizedQuery === "fifa" || normalizedQuery.includes("world cup")) {
    return {
      title: "FIFA World Cup 2026 Global Reach",
      kpis: [
        { label: "Total Deduplicated Reach", value: "845.2M", icon: Users, color: theme.ember, trend: "+42%" },
        { label: "Incremental Lift (Sports)", value: "+88%", icon: Zap, color: theme.violet, trend: "+12%" },
        { label: "Avg Frequency", value: "8.4x", icon: Activity, color: theme.paper, trend: "+2.1x" },
        { label: "Cost Per Acquisition", value: "$0.84", icon: DollarSign, color: theme.champagne, trend: "-$3.20" },
      ],
      reachData: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
        name: day,
        linear: day === 'Sat' || day === 'Sun' ? 45000 + (i * 2000) : 15000 + (i * 1000), 
        digital: day === 'Sat' || day === 'Sun' ? 85000 + (i * 3000) : 25000 + (i * 1500),
      })),
      allocationData: [
        { name: 'Linear TV', value: 65, fill: theme.ember },
        { name: 'OTT', value: 20, fill: theme.violet },
        { name: 'YouTube', value: 8, fill: '#FF0000' },
        { name: 'Meta', value: 5, fill: '#1877F2' },
        { name: 'Digital', value: 2, fill: theme.metal },
      ],
      performanceData: [
        { time: '00:00', conversions: 450 }, { time: '04:00', conversions: 200 },
        { time: '08:00', conversions: 1200 }, { time: '12:00', conversions: 4500 },
        { time: '16:00', conversions: 8900 }, { time: '20:00', conversions: 15400 },
        { time: '24:00', conversions: 5200 }
      ],
      demographics: [
        { segment: "Age 18-24 (Gen Z)", percentage: 48 },
        { segment: "Age 25-34 (Millennials)", percentage: 32 },
        { segment: "Age 35-44 (Gen X)", percentage: 12 },
        { segment: "Age 45+", percentage: 8 },
      ]
    };
  }

  if (normalizedQuery === "nike" || normalizedQuery === "apple") {
    return {
      title: `${query.toUpperCase()} - Q3 Product Launch`,
      kpis: [
        { label: "Total Deduplicated Reach", value: "112.4M", icon: Users, color: theme.ember, trend: "+18%" },
        { label: "Incremental Lift", value: "+34%", icon: Zap, color: theme.violet, trend: "+4%" },
        { label: "Avg Frequency", value: "4.2x", icon: Activity, color: theme.paper, trend: "+0.5x" },
        { label: "Cost Per Acquisition", value: "$2.15", icon: DollarSign, color: theme.champagne, trend: "-$0.40" },
      ],
      reachData: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
        name: day,
        linear: 5000 + (i * 800), 
        digital: 15000 + (i * 2500), 
      })),
      allocationData: [
        { name: 'Linear TV', value: 15, fill: theme.ember },
        { name: 'OTT', value: 35, fill: theme.violet },
        { name: 'YouTube', value: 25, fill: '#FF0000' },
        { name: 'Meta', value: 15, fill: '#1877F2' },
        { name: 'Digital', value: 10, fill: theme.metal },
      ],
      performanceData: [
        { time: '00:00', conversions: 120 }, { time: '04:00', conversions: 80 },
        { time: '08:00', conversions: 650 }, { time: '12:00', conversions: 1100 },
        { time: '16:00', conversions: 1500 }, { time: '20:00', conversions: 1900 },
        { time: '24:00', conversions: 400 } 
      ],
      demographics: [
        { segment: "Age 18-24 (Gen Z)", percentage: 22 },
        { segment: "Age 25-34 (Millennials)", percentage: 45 },
        { segment: "Age 35-44 (Gen X)", percentage: 20 },
        { segment: "Age 45+", percentage: 13 },
      ]
    };
  }

  // Deterministic Fallback
  const seed = generateDeterministicSeed(query);
  const m = (seed % 10) + 1; 
  
  return {
    title: `${query.toUpperCase()} - Campaign Overview`,
    kpis: [
      { label: "Total Deduplicated Reach", value: `${(1.2 * m).toFixed(1)}M`, icon: Users, color: theme.ember, trend: `+${(seed % 15) + 2}%` },
      { label: "Incremental Lift", value: `+${(seed % 30) + 10}%`, icon: Zap, color: theme.violet, trend: `+${seed % 8}%` },
      { label: "Avg Frequency", value: `${((seed % 4) + 2).toFixed(1)}x`, icon: Activity, color: theme.paper, trend: `-${((seed % 3) / 10).toFixed(1)}x` },
      { label: "Cost Per Acquisition", value: `$${((seed % 8) + 2).toFixed(2)}`, icon: DollarSign, color: theme.champagne, trend: `-$${((seed % 4) / 10).toFixed(2)}` },
    ],
    reachData: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
      name: day,
      linear: Math.floor(2000 + m * 500 + (seed % 1000) * i),
      digital: Math.floor(3000 + m * 800 + (seed % 1500) * i),
    })),
    allocationData: [
      { name: 'Linear TV', value: 30 + (seed % 20), fill: theme.ember },
      { name: 'OTT', value: 20 + (seed % 15), fill: theme.violet },
      { name: 'YouTube', value: 20 + (seed % 10), fill: '#FF0000' },
      { name: 'Meta', value: 15, fill: '#1877F2' },
      { name: 'Digital', value: 15, fill: theme.metal },
    ],
    performanceData: [
      { time: '00:00', conversions: 10 * m }, { time: '04:00', conversions: 5 * m },
      { time: '08:00', conversions: 40 * m }, { time: '12:00', conversions: 80 * m },
      { time: '16:00', conversions: 110 * m }, { time: '20:00', conversions: 140 * m },
      { time: '24:00', conversions: 60 * m }
    ],
    demographics: [
      { segment: "Age 18-24 (Gen Z)", percentage: 20 + (seed % 10) },
      { segment: "Age 25-34 (Millennials)", percentage: 35 + (seed % 15) },
      { segment: "Age 35-44 (Gen X)", percentage: 25 - (seed % 5) },
      { segment: "Age 45+", percentage: 20 - (seed % 10) },
    ]
  };
};

export default function Dashboard() {
  const [adQuery, setAdQuery] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasData, setHasData] = useState(false);
  const [currentData, setCurrentData] = useState<any>(null);
  
  // --- 1. SPOTLIGHT EFFECT STATE ---
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adQuery.trim()) return;
    
    setIsAnalyzing(true);
    setHasData(false);
    
    setTimeout(() => {
      setCurrentData(getDemoData(adQuery));
      setIsAnalyzing(false);
      setHasData(true);
    }, 1200); 
  };

  return (
    <div className="relative min-h-screen bg-theme-void text-white font-body selection:bg-theme-ember selection:text-white pb-20">
      
      {/* 1. SPOTLIGHT EFFECT */}
      <div 
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />

      {/* 2. TERMINAL STREAM */}
      <TerminalStream />

      {/* 3D Background */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <Sparkles count={200} scale={12} size={3} speed={0.4} opacity={0.8} color={theme.ember} />
          <Sparkles count={200} scale={12} size={3} speed={0.4} opacity={0.8} color={theme.violet} />
        </Canvas>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 fixed top-0 left-0 w-full bg-theme-void/90 backdrop-blur-md border-b border-white/10 h-16 flex items-center px-6">
        <Link href="/" className="flex items-center gap-2 text-theme-paper/70 hover:text-theme-ember transition-colors w-[150px]">
          <ArrowLeft size={18} />
          <span className="text-sm tracking-widest uppercase hidden md:inline">Back to Platform</span>
        </Link>
        <div className="mx-auto flex items-center gap-3">
          <Activity className="text-theme-violet" size={20} />
          <span className="font-display tracking-[0.2em] text-lg">SYNC ANALYTICS</span>
        </div>
        <div className="w-[150px]"></div>
      </nav>

      {/* Main Content */}
      <main className="relative z-30 pt-32 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <motion.h1 
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="text-4xl font-light tracking-widest mb-4"
          >
            {/* 5. DECRYPT ANIMATION ON STARTUP */}
            <DecryptText text="AD CAMPAIGN INTELLIGENCE" />
          </motion.h1>
          <p className="text-theme-paper/50 tracking-widest uppercase text-sm mb-8">Enter your ad details to pull exhaustive A-to-Z analytics</p>
          
          <motion.form 
            animate={{ boxShadow: [`0 0 20px -5px ${theme.ember}40`, `0 0 50px 5px ${theme.ember}70`, `0 0 20px -5px ${theme.ember}40`] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            onSubmit={handleAnalyze} 
            className="max-w-2xl mx-auto relative flex items-center rounded-full bg-theme-void/80 backdrop-blur-xl"
          >
            <Search className="absolute left-4 text-theme-paper/40" size={20} />
            <input 
              type="text" 
              value={adQuery}
              onChange={(e) => setAdQuery(e.target.value)}
              placeholder="e.g. 'FIFA' or 'Nike Q3'..."
              className="w-full bg-transparent border border-white/20 rounded-full py-4 pl-12 pr-32 text-white outline-none focus:border-theme-ember transition-colors"
            />
            <button 
              type="submit"
              disabled={isAnalyzing}
              className="absolute right-2 top-2 bottom-2 bg-theme-ember hover:bg-white hover:text-black transition-colors rounded-full px-6 text-sm tracking-widest uppercase font-semibold"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze"}
            </button>
          </motion.form>
        </motion.div>

        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="w-12 h-12 border-4 border-theme-ember/20 border-t-theme-ember rounded-full animate-spin mb-6"></div>
            <p className="text-theme-paper/60 tracking-widest uppercase text-sm animate-pulse font-mono">
              <DecryptText text="CROSS-REFERENCING AD DATABASES..." />
            </p>
          </motion.div>
        )}

        <AnimatePresence>
          {hasData && !isAnalyzing && currentData && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-8 pb-4 border-b border-white/10">
                <BarChart3 className="text-theme-ember" size={24} />
                <h2 className="text-2xl font-light tracking-widest uppercase">
                  {/* 5. DECRYPT ANIMATION ON FETCH */}
                  <DecryptText text={currentData.title} /> <span className="text-white/40">REPORT</span>
                </h2>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {currentData.kpis.map((kpi: any, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.03, y: -4 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl p-6 flex flex-col hover:border-theme-ember/40 hover:shadow-[0_10px_40px_-10px_rgba(255,106,61,0.2)] transition-all cursor-pointer overflow-hidden relative"
                  >
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <span className="text-xs uppercase tracking-widest text-theme-paper/50">{kpi.label}</span>
                      <kpi.icon size={18} style={{ color: kpi.color }} />
                    </div>
                    <div className="flex items-end justify-between relative z-10">
                      <span className="text-3xl font-light tracking-wider font-mono">
                        {/* 3. RAPID COUNT-UP NUMBERS */}
                        <CountUp valString={kpi.value} />
                      </span>
                      <span className="text-sm text-green-400 mb-1 tracking-wider font-mono">{kpi.trend}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Main Area Chart */}
                <div className="lg:col-span-2 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                  <h3 className="text-xs uppercase tracking-widest text-theme-paper/50 mb-6 flex items-center gap-2">
                    <Activity size={14} /> Reach & Frequency Buildup
                  </h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={currentData.reachData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorLinear" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={theme.ember} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={theme.ember} stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorDigital" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={theme.violet} stopOpacity={0.8}/>
                            <stop offset="95%" stopColor={theme.violet} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                        <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        {/* 4. GLASSMORPHIC TOOLTIPS */}
                        <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2, fill: 'rgba(255,255,255,0.02)' }} />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', opacity: 0.8 }} />
                        <Area type="monotone" dataKey="linear" stroke={theme.ember} strokeWidth={2} fillOpacity={1} fill="url(#colorLinear)" name="Linear TV" />
                        <Area type="monotone" dataKey="digital" stroke={theme.violet} strokeWidth={2} fillOpacity={1} fill="url(#colorDigital)" name="Digital OTT" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Bar Chart */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                  <h3 className="text-xs uppercase tracking-widest text-theme-paper/50 mb-6 flex items-center gap-2">
                    <PieChartIcon size={14} /> Budget Allocation
                  </h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={currentData.allocationData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={80} stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 11}} />
                        {/* 4. GLASSMORPHIC TOOLTIPS */}
                        <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} content={<CustomTooltip />} />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                          {currentData.allocationData.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
                 {/* Conversion Timeline */}
                 <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                  <h3 className="text-xs uppercase tracking-widest text-theme-paper/50 mb-6 flex items-center gap-2">
                    <TrendingUp size={14} /> 24hr Conversion Velocity
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={currentData.performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                        <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        {/* 4. GLASSMORPHIC TOOLTIPS */}
                        <RechartsTooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="conversions" stroke={theme.champagne} strokeWidth={3} dot={{ fill: theme.champagne, r: 4 }} activeDot={{ r: 8, fill: theme.void, stroke: theme.champagne, strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Audience Demographics Summary */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                  <h3 className="text-xs uppercase tracking-widest text-theme-paper/50 mb-6 flex items-center gap-2">
                    <Target size={14} /> Audience Demographics A-to-Z
                  </h3>
                  <div className="space-y-4 mt-8">
                    {currentData.demographics.map((demo: any, idx: number) => (
                      <div key={idx} className="group">
                        <div className="flex justify-between text-sm text-theme-paper/80 mb-2 transition-colors group-hover:text-white">
                          <span>{demo.segment}</span>
                          <span className="font-mono text-theme-ember font-bold">
                            {/* 3. RAPID COUNT-UP NUMBERS */}
                            <CountUp valString={`${demo.percentage}%`} />
                          </span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${demo.percentage}%` }}
                            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-theme-violet to-theme-ember rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
