import {
  Activity,
  ArrowLeft,
  Loader2,
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const QUICK_PROMPTS = [
  "What is the current price and P/E ratio of AAPL?",
  "Calculate SIP of ₹5000/month at 12% for 10 years",
  "Explain EBITDA in simple terms",
];

const DEFAULT_TICKERS = ["AAPL", "TSLA", "MSFT"];

export default function Dashboard({ onBack, initialPrompt = "" }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Welcome to Finora! Ask me about any live stock (e.g., AAPL, RELIANCE.NS), calculate SIP returns, or learn a finance concept.",
    },
  ]);
  const [input, setInput] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [stocks, setStocks] = useState([]);
  const [stocksLoading, setStocksLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const fetchWatchlist = async () => {
    setStocksLoading(true);
    try {
      const results = await Promise.all(
        DEFAULT_TICKERS.map(async (ticker) => {
          const res = await fetch(`${API_BASE}/api/stock/${ticker}`);
          return res.ok ? await res.json() : null;
        })
      );
      setStocks(results.filter(Boolean));
    } catch (err) {
      console.error("Failed to fetch watchlist:", err);
    } finally {
      setStocksLoading(false);
    }
  };

  const loadHistory = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/history`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.messages && data.messages.length > 0) {
        setMessages(
          data.messages.map((m) => ({
            role: m.role,
            text: m.content,
          }))
        );
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
    }
  };

  useEffect(() => {
    fetchWatchlist();
    loadHistory();
  }, []);

  const sendMessage = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Something went wrong on the server.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.response || "No response received." },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Error: ${err.message}. Make sure your FastAPI backend is running and GEMINI_API_KEY is set in backend/.env.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = async () => {
    try {
      await fetch(`${API_BASE}/api/history`, { method: "DELETE" });
    } catch (err) {
      console.error("Failed to clear history:", err);
    }
    setMessages([
      {
        role: "assistant",
        text: "Started a fresh session! What would you like to analyze today?",
      },
    ]);
  };

  return (
    <div className="h-screen bg-[#0B1120] text-[#F8FAFC] flex overflow-hidden font-sans">
      {/* Left Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-[#0F172A] border-r border-[#1F2D42] p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#38BDF8]/20 to-[#10B981]/20 border border-[#2DD4BF]/30 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-[#2DD4BF]" />
            </div>
            <span className="font-bold text-lg tracking-tight">Finora</span>
          </div>
          <button
            onClick={onBack}
            title="Back to Home"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#172235] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-[#0B1120] bg-gradient-to-r from-[#38BDF8] to-[#10B981] hover:opacity-90 transition-opacity cursor-pointer mb-6"
        >
          <Plus className="w-4 h-4" />
          <span>New Analysis</span>
        </button>

        <div className="flex-1 space-y-1.5 overflow-y-auto">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] px-2 mb-2">
            Quick Topics
          </p>
          {QUICK_PROMPTS.map((item, i) => (
            <button
              key={i}
              onClick={() => sendMessage(item)}
              className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-white hover:bg-[#172235] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span className="truncate">{item}</span>
            </button>
          ))}
        </div>

        <div className="pt-4 border-t border-[#1F2D42] flex items-center gap-2 text-xs text-[#94A3B8]">
          <ShieldCheck className="w-4 h-4 text-[#10B981]" />
          <span>Gemini + yfinance Live</span>
        </div>
      </aside>

      {/* Center Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-14 border-b border-[#1F2D42] bg-[#111C2D]/60 backdrop-blur-md px-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#2DD4BF]" />
            <h2 className="text-sm font-semibold">Finora AI Agent Workspace</h2>
          </div>
          <span className="text-xs text-[#10B981] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            Connected
          </span>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#1D3557]/90 border border-[#38BDF8]/30 text-white rounded-tr-sm whitespace-pre-wrap"
                    : "bg-[#111C2D] border border-[#1F2D42] text-[#E2E8F0] rounded-tl-sm"
                }`}
              >
                {msg.role === "assistant" ? (
                  <ReactMarkdown
                    components={{
                      h3: ({ ...props }) => (
                        <h3
                          className="text-sm font-semibold text-[#2DD4BF] mt-3 mb-1"
                          {...props}
                        />
                      ),
                      p: ({ ...props }) => (
                        <p className="mb-2 last:mb-0" {...props} />
                      ),
                      ul: ({ ...props }) => (
                        <ul
                          className="list-disc list-inside space-y-1 mb-2"
                          {...props}
                        />
                      ),
                      strong: ({ ...props }) => (
                        <strong className="font-semibold text-white" {...props} />
                      ),
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-tl-sm bg-[#111C2D] border border-[#1F2D42] px-4 py-3 text-sm text-[#94A3B8] flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#2DD4BF]" />
                <span>Analyzing market data...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input Box */}
        <div className="p-4 border-t border-[#1F2D42] bg-[#0F172A]/80">
          <div className="max-w-3xl mx-auto flex items-center gap-2 rounded-xl bg-[#0B1120] border border-[#1F2D42] px-4 py-2.5 focus-within:border-[#2DD4BF]/60 transition-colors">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about a stock (e.g. AAPL, TSLA), SIP math, or finance term..."
              className="flex-1 bg-transparent text-sm text-white placeholder-[#64748B] outline-none"
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="p-2 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#10B981] text-[#0B1120] disabled:opacity-40 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      {/* Right Panel: Live Market Insights */}
      <aside className="hidden lg:flex w-72 flex-col bg-[#0F172A] border-l border-[#1F2D42] p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#2DD4BF]" />
            <h3 className="text-sm font-semibold">Live Market Watch</h3>
          </div>
          <button
            onClick={fetchWatchlist}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#172235] cursor-pointer"
            title="Refresh"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${stocksLoading ? "animate-spin" : ""}`}
            />
          </button>
        </div>

        <div className="space-y-3">
          {stocks.map((s) => (
            <button
              key={s.ticker}
              onClick={() =>
                sendMessage(`Give me a quick analysis of ${s.ticker}`)
              }
              className="w-full text-left p-3.5 rounded-xl bg-[#111C2D] border border-[#1F2D42] hover:border-[#2DD4BF]/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm text-white">
                  {s.ticker}
                </span>
                <span className="text-sm font-bold text-[#10B981]">
                  {s.price ? `$${Number(s.price).toFixed(2)}` : "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
                <span className="truncate max-w-[120px]">{s.name}</span>
                <span>
                  P/E: {s.pe_ratio ? Number(s.pe_ratio).toFixed(1) : "—"}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#38BDF8]/10 to-[#10B981]/10 border border-[#2DD4BF]/25 text-xs text-[#CBD5E1] leading-relaxed">
          Click any ticker card above to ask Finora for an instant breakdown.
        </div>
      </aside>
    </div>
  );
}