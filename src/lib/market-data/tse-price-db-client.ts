const HISTORY_BASE_URL =
  "https://raw.githubusercontent.com/git-san-934/tse-price-db/main/data/history";

export interface StockPrice {
  code: string;
  date: string;
  close: number;
}

interface DailyBar {
  date: string;
  close: number | null;
}

/**
 * Fetches the most recent daily close for a stock code from tse-price-db
 * (our own public repository, no API key needed). Returns null when the
 * code is unknown or the request fails, so callers can show "not available".
 */
export async function fetchLatestStockPrice(code: string): Promise<StockPrice | null> {
  // tse-price-db uses 5-character codes (4-character code + "0").
  const dbCode = code.length === 4 ? `${code}0` : code;

  try {
    const response = await fetch(`${HISTORY_BASE_URL}/${encodeURIComponent(dbCode)}.json`, {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`tse-price-db returned status ${response.status}`);
    }

    const bars = (await response.json()) as DailyBar[];
    for (let i = bars.length - 1; i >= 0; i--) {
      const { date, close } = bars[i];
      if (typeof close === "number") {
        return { code: dbCode, date, close };
      }
    }
    return null;
  } catch (error) {
    console.error("tse-price-db fetchLatestStockPrice failed", error);
    return null;
  }
}
