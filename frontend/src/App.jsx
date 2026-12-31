import React, { useState } from "react";
import {
  TrendingUp,
  MessageSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Send,
  Mic,
  BarChart3,
  PieChart,
  Zap,
  Lock,
} from "lucide-react";
import Dashboard from "./Dashboard";

const SAMPLE_PROMPTS = [
  "Analyze AAPL stock",
  "Calculate SIP returns",
  "Explain P/E ratio",
];

export default function App() {
  const [input, setInput] = useState("");
  const [view, setView] = useState("landing"); // "landing" | "dashboard"
  const [initialPrompt, setInitialPrompt] = useState("");

  const openDashboard = (prompt = "") => {
    setInitialPrompt(prompt);
    setView("dashboard");
  };

  if (view === "dashboard") {
    return (
      <Dashboard
        onBack={() => setView("landing")}
        initialPrompt={initialPrompt}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] font-sans selection:bg-[#2DD4BF]/30 selection:text-white overflow-x-hidden">
      {/* Subtle Background Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#38BDF8]/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-[#10B981]/10 blur-[130px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8]/20 to-[#10B981]/20 border border-[#2DD4BF]/30 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-[#2DD4BF]" />
          </div>
          <span className="text-xl font-bold tracking-tight">Finora</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#94A3B8]">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Solutions
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Security
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => openDashboard()}
            className="text-sm text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
          >
            Sign In
          </button>
          <button
            onClick={() => openDashboard()}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-[#0B1120] bg-gradient-to-r from-[#38BDF8] to-[#10B981] hover:opacity-90 transition-opacity cursor-pointer shadow-lg shadow-[#10B981]/20"
          >
            Get Started Free
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-20 lg:pt-20 lg:grid lg:grid-cols-12 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C2D] border border-[#2DD4BF]/30 text-xs font-medium text-[#2DD4BF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MEET THE FUTURE OF PERSONAL FINANCE & WEALTH AI</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
            Smart financial answers, instantly.{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#10B981] bg-clip-text text-transparent">
              Powered by AI.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed">
            Your 24/7 AI-driven financial assistant. Analyze live stock metrics,
            calculate SIP returns, break down market trends, and master finance
            concepts—all through natural conversation.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => openDashboard()}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-[#0B1120] bg-gradient-to-r from-[#38BDF8] to-[#10B981] hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-[#38BDF8]/20"
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Chat with Finora</span>
            </button>

            <button
              onClick={() => openDashboard("What is the current price and P/E ratio of AAPL?")}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-white bg-[#172235] border border-[#1F2D42] hover:border-[#38BDF8]/50 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#38BDF8]" />
              <span>Try Live Demo</span>
            </button>
          </div>

          <div className="pt-4 flex items-center gap-3 text-xs text-[#94A3B8]">
            <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
            <span>Real-time market data powered by yfinance & Gemini AI</span>
          </div>
        </div>

        {/* Right Column: Floating Glass Chat Preview Card */}
        <div className="lg:col-span-6 mt-14 lg:mt-0 relative lg:pl-10">
          {/* Floating Portfolio Badge (shifted clear of chat bubble) */}
          <div className="hidden xl:flex flex-col absolute -left-14 top-20 z-20 px-4 py-3 rounded-xl bg-[#111C2D]/95 backdrop-blur-md border border-[#1F2D42] shadow-2xl">
            <span className="text-base font-bold text-white">$24,850.40</span>
            <span className="text-[11px] text-[#10B981] font-medium">
              Total Balance (+14.2%)
            </span>
          </div>

          {/* Floating Security Badge */}
          <div className="hidden sm:flex items-center gap-3 absolute -right-4 bottom-20 z-20 px-4 py-2.5 rounded-xl bg-[#111C2D]/95 backdrop-blur-md border border-[#1F2D42] shadow-2xl">
            <div className="w-8 h-8 rounded-lg bg-[#10B981]/15 flex items-center justify-center">
              <Lock className="w-4 h-4 text-[#10B981]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Secure API</p>
              <p className="text-[11px] text-[#94A3B8]">Live Data Ready</p>
            </div>
          </div>

          {/* Main Chat Card */}
          <div className="rounded-2xl bg-[#111C2D]/85 backdrop-blur-xl border border-[#1F2D42] p-5 shadow-2xl shadow-black/50">
            <div className="flex items-center gap-3 pb-4 border-b border-[#1F2D42]">
              <div className="w-9 h-9 rounded-lg bg-[#172235] border border-[#2DD4BF]/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Finora AI Assistant
                </h3>
                <p className="text-xs text-[#10B981] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] inline-block animate-pulse" />
                  Live Assistant
                </p>
              </div>
            </div>

            <div className="py-5 space-y-4 text-sm">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#172235] border border-[#1F2D42] px-4 py-3 text-[#E2E8F0]">
                Hello! How can I help with your financial goals today?
              </div>

              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#1D3557]/80 border border-[#38BDF8]/30 px-4 py-3 text-white">
                Compare my investment portfolio performance this quarter with the
                S&amp;P 500.
              </div>

              <div className="rounded-2xl rounded-tl-sm bg-[#172235] border border-[#1F2D42] p-4 space-y-3">
                <p className="text-[#CBD5E1] text-xs leading-relaxed">
                  Here is your Q3 portfolio overview. You outpaced the S&amp;P
                  500 by{" "}
                  <span className="text-[#10B981] font-semibold">+2.4%</span>,
                  driven by strong returns in tech.
                </p>

                <div className="h-24 rounded-xl bg-[#0B1120]/70 border border-[#1F2D42] p-3 flex items-end justify-between gap-2">
                  {[35, 50, 42, 68, 60, 82, 95].map((h, idx) => (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                    >
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-[#38BDF8] to-[#10B981]"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-[#38BDF8]">Portfolio: +11.8%</span>
                  <span className="text-[#94A3B8]">S&amp;P 500: +9.4%</span>
                  <span className="text-[#10B981]">Net Gain: +$4,210</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pb-3">
              {SAMPLE_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => openDashboard(chip)}
                  className="px-3 py-1.5 rounded-full text-xs text-[#94A3B8] bg-[#0B1120]/80 border border-[#1F2D42] hover:border-[#2DD4BF]/50 hover:text-white transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#0B1120] border border-[#1F2D42] px-3.5 py-2.5 focus-within:border-[#38BDF8]/60 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && openDashboard(input)}
                placeholder="Ask Finora about stocks, SIPs, or concepts..."
                className="flex-1 bg-transparent text-xs text-white placeholder-[#64748B] outline-none"
              />
              <Mic className="w-4 h-4 text-[#64748B] cursor-pointer hover:text-white" />
              <button
                onClick={() => openDashboard(input)}
                className="p-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#10B981] text-[#0B1120] cursor-pointer hover:opacity-90"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Highlights */}
      <section
        id="features"
        className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-[#1F2D42]"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#2DD4BF] uppercase mb-2">
            Features &amp; Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Supercharge your money with purpose-built financial AI.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: BarChart3,
              title: "Live Stock Analysis",
              desc: "Pull real-time prices, P/E ratios, market cap, and dividend yields directly inside chat.",
            },
            {
              icon: PieChart,
              title: "Smart SIP & ROI Calculators",
              desc: "Model long-term compounding and compare investment scenarios with exact math.",
            },
            {
              icon: Zap,
              title: "Plain-English Finance Guide",
              desc: "Break down concepts like EBITDA, equity, diversification, and risk in seconds.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#111C2D] border border-[#1F2D42] hover:border-[#2DD4BF]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#38BDF8]/20 to-[#10B981]/20 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-[#2DD4BF]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}