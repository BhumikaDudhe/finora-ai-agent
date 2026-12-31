import os
import yfinance as yf
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from pydantic import BaseModel

from db import init_db, save_message, get_history, clear_history

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="Finora AI Agent API", lifespan=lifespan)

# Allow React (Vite) frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://finora-ai-agent.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini client
api_key = os.getenv("GEMINI_API_KEY")
client = (
    genai.Client(api_key=api_key)
    if api_key and api_key != "your_gemini_api_key_here"
    else None
)


# --- Tool Functions (Agentic Capabilities) ---

def get_stock_info(ticker: str) -> dict:
    """Fetch live stock price, market cap, P/E ratio, and dividend yield for a given ticker (e.g., AAPL, TSLA, RELIANCE.NS)."""
    try:
        stock = yf.Ticker(ticker)
        info = stock.info
        return {
            "ticker": ticker.upper(),
            "name": info.get("shortName", ticker.upper()),
            "price": info.get("currentPrice") or info.get("regularMarketPrice"),
            "currency": info.get("currency", "USD"),
            "market_cap": info.get("marketCap"),
            "pe_ratio": info.get("trailingPE"),
            "dividend_yield": info.get("dividendYield"),
            "52_week_high": info.get("fiftyTwoWeekHigh"),
            "52_week_low": info.get("fiftyTwoWeekLow"),
        }
    except Exception as e:
        return {"error": f"Could not fetch data for {ticker}: {str(e)}"}


def calculate_sip(monthly_investment: float, annual_rate_percent: float, years: int) -> dict:
    """Calculate SIP (Systematic Investment Plan) future value, total invested, and estimated returns."""
    months = years * 12
    r = (annual_rate_percent / 100) / 12
    future_value = monthly_investment * (((1 + r) ** months - 1) / r) * (1 + r)
    total_invested = monthly_investment * months
    estimated_returns = future_value - total_invested
    return {
        "monthly_investment": monthly_investment,
        "annual_rate_percent": annual_rate_percent,
        "years": years,
        "total_invested": round(total_invested, 2),
        "estimated_returns": round(estimated_returns, 2),
        "future_value": round(future_value, 2),
    }


# --- API Models ---

class ChatRequest(BaseModel):
    message: str


# --- Routes ---

@app.get("/")
def root():
    return {"status": "Finora AI Agent API is running"}


@app.get("/api/stock/{ticker}")
def stock_endpoint(ticker: str):
    return get_stock_info(ticker)


@app.get("/api/history")
def history_endpoint():
    try:
        rows = get_history(limit=50)
        return {"messages": rows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")


@app.delete("/api/history")
def clear_history_endpoint():
    try:
        clear_history()
        return {"status": "History cleared"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")


@app.post("/api/chat")
def chat_endpoint(req: ChatRequest):
    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is missing or not set in backend/.env",
        )

    try:
        # Save user message to Neon DB
        save_message("user", req.message)

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=req.message,
            config=types.GenerateContentConfig(
                system_instruction=(
                    "You are Finora, a concise, sharp, and beginner-friendly AI finance assistant. "
                    "Use the provided tools whenever the user asks about live stock prices/metrics or SIP calculations. "
                    "Always explain financial concepts clearly with real numbers when available."
                ),
                tools=[get_stock_info, calculate_sip],
            ),
        )
        reply = response.text or "No response generated."

        # Save assistant reply to Neon DB
        save_message("assistant", reply)

        return {"response": reply}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))