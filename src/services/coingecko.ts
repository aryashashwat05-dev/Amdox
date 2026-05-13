/**
 * CoinGecko API Service
 * Fetches real-time cryptocurrency data
 */

export interface CoinGeckoMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  market_cap_change_percentage_24h: number;
}

export interface CoinGeckoHistoricalData {
  prices: [number, number][];
  market_caps: [number, number][];
  volumes: [number, number][];
}

const BASE_URL = 'https://api.coingecko.com/api/v3';

/**
 * Fetch top cryptocurrencies by market cap
 */
export async function getTopCryptos(limit: number = 50): Promise<CoinGeckoMarketData[]> {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(
        `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch cryptocurrencies`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid response format');
      return data;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`Attempt ${attempt + 1}/${maxRetries} - Error fetching top cryptos:`, lastError);
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  console.error('Failed to fetch cryptocurrencies after all retries:', lastError);
  return [];
}

/**
 * Fetch specific cryptocurrency data by ID
 */
export async function getCryptoById(cryptoId: string): Promise<CoinGeckoMarketData | null> {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(
        `${BASE_URL}/coins/${cryptoId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch cryptocurrency`);
      const data = await response.json();
      return {
        id: data.id,
        symbol: data.symbol,
        name: data.name,
        image: data.image?.large || '',
        current_price: data.market_data?.current_price?.usd || 0,
        market_cap: data.market_data?.market_cap?.usd || 0,
        market_cap_rank: data.market_cap_rank || 0,
        total_volume: data.market_data?.total_volume?.usd || 0,
        price_change_percentage_24h: data.market_data?.price_change_percentage_24h || 0,
        market_cap_change_percentage_24h: data.market_data?.market_cap_change_percentage_24h || 0,
      };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`Attempt ${attempt + 1}/${maxRetries} - Error fetching crypto by ID:`, lastError);
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  console.error('Failed to fetch cryptocurrency after all retries:', lastError);
  return null;
}

/**
 * Fetch historical price data for a cryptocurrency
 */
export async function getCryptoHistory(
  cryptoId: string,
  days: number = 30
): Promise<CoinGeckoHistoricalData | null> {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(
        `${BASE_URL}/coins/${cryptoId}/market_chart?vs_currency=usd&days=${days}&interval=daily`,
        {
          headers: {
            'Accept': 'application/json',
          },
        }
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch historical data`);
      return await response.json();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`Attempt ${attempt + 1}/${maxRetries} - Error fetching crypto history:`, lastError);
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  console.error('Failed to fetch historical data after all retries:', lastError);
  return null;
}

/**
 * Search for cryptocurrencies
 */
export async function searchCryptos(query: string): Promise<Array<{ id: string; name: string; symbol: string; thumb: string }>> {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(`${BASE_URL}/search?query=${encodeURIComponent(query)}`, {
        headers: {
          'Accept': 'application/json',
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to search cryptocurrencies`);
      const data = await response.json();
      return data.coins || [];
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`Attempt ${attempt + 1}/${maxRetries} - Error searching cryptos:`, lastError);
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  console.error('Failed to search cryptocurrencies after all retries:', lastError);
  return [];
}

/**
 * Get global market data
 */
export async function getGlobalMarketData() {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(`${BASE_URL}/global`, {
        headers: {
          'Accept': 'application/json',
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch global data`);
      const data = await response.json();
      return {
        totalMarketCap: data.data?.total_market_cap?.usd || 0,
        totalVolume: data.data?.total_volume?.usd || 0,
        btcDominance: data.data?.btc_dominance || 0,
        marketCapChangePercentage24h: data.data?.market_cap_change_percentage_24h_usd || 0,
      };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.error(`Attempt ${attempt + 1}/${maxRetries} - Error fetching global market data:`, lastError);
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  console.error('Failed to fetch global market data after all retries:', lastError);
  return null;
}
