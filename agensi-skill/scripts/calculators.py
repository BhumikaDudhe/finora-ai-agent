"""Standalone financial calculators for the Finora Agensi skill."""


def calculate_sip(monthly_investment: float, annual_rate_percent: float, years: int) -> dict:
    """Calculate SIP future value, total invested, and estimated returns."""
    if monthly_investment <= 0 or years <= 0:
        raise ValueError("monthly_investment and years must be greater than 0.")

    months = years * 12
    r = (annual_rate_percent / 100) / 12

    if r == 0:
        future_value = monthly_investment * months
    else:
        future_value = monthly_investment * (((1 + r) ** months - 1) / r) * (1 + r)

    total_invested = monthly_investment * months
    estimated_returns = future_value - total_invested

    return {
        "monthly_investment": round(monthly_investment, 2),
        "annual_rate_percent": annual_rate_percent,
        "years": years,
        "total_invested": round(total_invested, 2),
        "estimated_returns": round(estimated_returns, 2),
        "future_value": round(future_value, 2),
    }


def calculate_roi(initial_investment: float, final_value: float) -> dict:
    """Calculate Return on Investment (ROI) in amount and percentage."""
    if initial_investment <= 0:
        raise ValueError("initial_investment must be greater than 0.")

    net_profit = final_value - initial_investment
    roi_percent = (net_profit / initial_investment) * 100

    return {
        "initial_investment": round(initial_investment, 2),
        "final_value": round(final_value, 2),
        "net_profit": round(net_profit, 2),
        "roi_percent": round(roi_percent, 2),
    }


def calculate_pe(share_price: float, eps: float) -> dict:
    """Calculate Price-to-Earnings (P/E) ratio."""
    if eps == 0:
        raise ValueError("EPS cannot be zero when calculating P/E ratio.")

    return {
        "share_price": round(share_price, 2),
        "eps": round(eps, 2),
        "pe_ratio": round(share_price / eps, 2),
    }


if __name__ == "__main__":
    print("SIP Example:", calculate_sip(5000, 12, 10))
    print("ROI Example:", calculate_roi(10000, 14500))
    print("P/E Example:", calculate_pe(180, 6))