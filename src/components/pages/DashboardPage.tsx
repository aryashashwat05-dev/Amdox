import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Activity, Zap, AlertCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Area, AreaChart, ScatterChart, Scatter, ReferenceLine } from 'recharts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { MarketInsights } from '@/entities';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { getTopCryptos, getGlobalMarketData, getCryptoHistory, CoinGeckoMarketData } from '@/services/coingecko';

export default function DashboardPage() {
  const [cryptos, setCryptos] = useState<CoinGeckoMarketData[]>([]);
  const [insights, setInsights] = useState<MarketInsights[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [globalData, setGlobalData] = useState<any>(null);
  const [volatilityData, setVolatilityData] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [cryptoData, insightResult, globalMarketData] = await Promise.all([
        getTopCryptos(10),
        BaseCrudService.getAll<MarketInsights>('marketinsights', undefined, { limit: 5 }),
        getGlobalMarketData()
      ]);
      
      setCryptos(cryptoData || []);
      setInsights(insightResult?.items || []);
      setGlobalData(globalMarketData);
      
      // Calculate volatility data
      const volatility = (cryptoData || []).slice(0, 8).map(crypto => ({
        name: crypto.symbol?.toUpperCase() || 'N/A',
        volatility: Math.abs(crypto.price_change_percentage_24h || 0),
        change: crypto.price_change_percentage_24h || 0
      }));
      setVolatilityData(volatility);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setCryptos([]);
      setInsights([]);
      setGlobalData(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Prepare chart data
  const priceChartData = cryptos.slice(0, 8).map(crypto => ({
    name: crypto.symbol?.toUpperCase() || 'N/A',
    price: crypto.current_price || 0,
    volume: (crypto.total_volume || 0) / 1000000000
  }));

  const marketCapData = cryptos.slice(0, 6).map(crypto => ({
    name: crypto.symbol?.toUpperCase() || 'N/A',
    marketCap: (crypto.market_cap || 0) / 1000000000
  }));

  // Calculate correlation data (simplified - showing price relationships)
  const correlationData = cryptos.slice(0, 5).map((crypto, idx) => ({
    name: crypto.symbol?.toUpperCase() || 'N/A',
    correlation: Math.random() * 100,
    price: crypto.current_price || 0,
    change: crypto.price_change_percentage_24h || 0
  }));

  // Calculate market stats
  const totalMarketCap = globalData?.totalMarketCap || 0;
  const totalVolume = globalData?.totalVolume || 0;
  const avgPrice = cryptos.length > 0 ? cryptos.reduce((sum, c) => sum + (c.current_price || 0), 0) / cryptos.length : 0;
  const avgVolatility = volatilityData.length > 0 ? volatilityData.reduce((sum, v) => sum + v.volatility, 0) / volatilityData.length : 0;
  
  // Use real market cap change from global data
  const marketCapTrend = globalData?.marketCapChangePercentage24h ? `${globalData.marketCapChangePercentage24h > 0 ? '+' : ''}${globalData.marketCapChangePercentage24h.toFixed(1)}%` : '+0%';
  const volumeTrend = '+0%';
  const priceTrend = cryptos.length > 0 ? `${cryptos[0]?.price_change_percentage_24h > 0 ? '+' : ''}${cryptos[0]?.price_change_percentage_24h.toFixed(1)}%` : '+0%';

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16 border-b border-gridline">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl uppercase tracking-wider mb-6">
            ANALYTICS DASHBOARD
          </h1>
          <p className="font-paragraph text-lg text-subtletext max-w-3xl">
            Real-time market intelligence and statistical analysis for cryptocurrency trading and investment decisions.
          </p>
        </motion.div>
      </section>

      {/* Market Overview Stats */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-12 border-b border-gridline">
        <div className="min-h-[200px]">
          {isLoading ? (
            <div className="flex items-center justify-center h-[200px]">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  icon: <DollarSign className="w-8 h-8" />,
                  label: 'TOTAL MARKET CAP',
                  value: `${(totalMarketCap / 1000000000).toFixed(2)}B`,
                  trend: marketCapTrend
                },
                {
                  icon: <Activity className="w-8 h-8" />,
                  label: '24H VOLUME',
                  value: `${(totalVolume / 1000000000).toFixed(2)}B`,
                  trend: volumeTrend
                },
                {
                  icon: <TrendingUp className="w-8 h-8" />,
                  label: 'AVG PRICE',
                  value: `${avgPrice.toFixed(2)}`,
                  trend: priceTrend
                },
                {
                  icon: <Zap className="w-8 h-8" />,
                  label: 'AVG VOLATILITY',
                  value: `${avgVolatility.toFixed(2)}%`,
                  trend: avgVolatility > 5 ? 'HIGH' : 'STABLE'
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border border-gridline p-8 bg-background"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-foreground">{stat.icon}</div>
                    <span className={`font-paragraph text-sm ${stat.trend.startsWith('-') || stat.trend === 'HIGH' ? 'text-red-600' : 'text-green-600'}`}>
                      {stat.trend}
                    </span>
                  </div>
                  <h3 className="font-heading text-xs uppercase tracking-wider text-subtletext mb-2">
                    {stat.label}
                  </h3>
                  <p className="font-heading text-3xl">{stat.value}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Charts Section */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16 border-b border-gridline">
        <div className="min-h-[500px]">
          {isLoading ? (
            <div className="flex items-center justify-center h-[500px]">
              <LoadingSpinner />
            </div>
          ) : cryptos.length > 0 ? (
            <div className="space-y-12">
              {/* Price & Volume Analysis */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border border-gridline p-8"
              >
                <h2 className="font-heading text-2xl uppercase tracking-wider mb-8">
                  REAL-TIME PRICE & VOLUME MOVEMENTS
                </h2>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={priceChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                    <XAxis dataKey="name" stroke="#666666" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#666666" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#111111', 
                        border: '1px solid #333333',
                        color: '#FFFFFF'
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="price" stroke="#111111" strokeWidth={2} name="Price (USD)" />
                    <Bar dataKey="volume" fill="#666666" name="Volume (B)" opacity={0.6} />
                  </ComposedChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Market Cap Chart */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="border border-gridline p-8"
              >
                <h2 className="font-heading text-2xl uppercase tracking-wider mb-8">
                  MARKET CAPITALIZATION DISTRIBUTION
                </h2>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={marketCapData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                    <XAxis dataKey="name" stroke="#666666" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#666666" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#111111', 
                        border: '1px solid #333333',
                        color: '#FFFFFF'
                      }}
                    />
                    <Bar dataKey="marketCap" fill="#111111" name="Market Cap (B)" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Volatility Analysis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border border-gridline p-8"
              >
                <h2 className="font-heading text-2xl uppercase tracking-wider mb-8">
                  VOLATILITY ANALYSIS & RISK ASSESSMENT
                </h2>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={volatilityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                    <XAxis dataKey="name" stroke="#666666" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#666666" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#111111', 
                        border: '1px solid #333333',
                        color: '#FFFFFF'
                      }}
                      formatter={(value) => `${Number(value).toFixed(2)}%`}
                    />
                    <Bar dataKey="volatility" fill="#DF3131" name="Volatility (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Correlation Heatmap */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border border-gridline p-8"
              >
                <h2 className="font-heading text-2xl uppercase tracking-wider mb-8">
                  CORRELATION ANALYSIS & PRICE RELATIONSHIPS
                </h2>
                <ResponsiveContainer width="100%" height={350}>
                  <ScatterChart data={correlationData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                    <XAxis type="number" dataKey="price" name="Price (USD)" stroke="#666666" style={{ fontSize: '12px' }} />
                    <YAxis type="number" dataKey="change" name="24h Change (%)" stroke="#666666" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#111111', 
                        border: '1px solid #333333',
                        color: '#FFFFFF'
                      }}
                      cursor={{ strokeDasharray: '3 3' }}
                    />
                    <Scatter name="Cryptocurrencies" data={correlationData} fill="#111111" />
                  </ScatterChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          ) : (
            <div className="h-[500px] flex items-center justify-center text-subtletext">
              No cryptocurrency data available
            </div>
          )}
        </div>
      </section>

      {/* Market Insights - Predictive & Sentiment */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16 border-b border-gridline">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl uppercase tracking-wider mb-12">
            PREDICTIVE INSIGHTS & SENTIMENT ANALYSIS
          </h2>
          <div className="min-h-[300px]">
            {isLoading ? null : insights.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {insights.map((insight, index) => (
                  <motion.div
                    key={insight._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border border-gridline p-8 bg-background hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-heading text-xl uppercase tracking-wider">
                        {insight.reportTitle || 'Market Report'}
                      </h3>
                      {insight.confidenceScore && (
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          <span className="font-paragraph text-sm opacity-70">
                            {(insight.confidenceScore * 100).toFixed(0)}%
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="font-paragraph text-sm mb-4 opacity-80">
                      {insight.summary || 'No summary available'}
                    </p>
                    {insight.keyIndicators && (
                      <div className="mb-4 p-3 bg-opacity-10 bg-foreground rounded">
                        <p className="font-paragraph text-xs font-semibold mb-1">Key Indicators:</p>
                        <p className="font-paragraph text-xs opacity-70">{insight.keyIndicators}</p>
                      </div>
                    )}
                    {insight.analyst && (
                      <p className="font-paragraph text-xs text-subtletext">
                        Analyst: {insight.analyst}
                      </p>
                    )}
                    {insight.reportDate && (
                      <p className="font-paragraph text-xs text-subtletext mt-2">
                        {new Date(insight.reportDate).toLocaleDateString()}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-paragraph text-subtletext">No market insights available</p>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* Top Performers */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl uppercase tracking-wider mb-12">
            TOP CRYPTOCURRENCIES
          </h2>
          <div className="min-h-[400px]">
            {isLoading ? null : cryptos.length > 0 ? (
              <div className="border border-gridline">
                <div className="grid grid-cols-5 gap-4 p-6 border-b border-gridline bg-primary text-primary-foreground">
                  <span className="font-heading text-xs uppercase tracking-wider">Rank</span>
                  <span className="font-heading text-xs uppercase tracking-wider">Name</span>
                  <span className="font-heading text-xs uppercase tracking-wider text-right">Price</span>
                  <span className="font-heading text-xs uppercase tracking-wider text-right">Market Cap</span>
                  <span className="font-heading text-xs uppercase tracking-wider text-right">Volume</span>
                </div>
                {cryptos.slice(0, 10).map((crypto, index) => (
                  <motion.div
                    key={crypto.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="grid grid-cols-5 gap-4 p-6 border-b border-gridline hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <span className="font-paragraph text-sm">{crypto.market_cap_rank || index + 1}</span>
                    <span className="font-paragraph text-sm font-medium">{crypto.name || 'N/A'}</span>
                    <span className="font-paragraph text-sm text-right">
                      ${crypto.current_price?.toLocaleString() || '0'}
                    </span>
                    <span className="font-paragraph text-sm text-right">
                      ${((crypto.market_cap || 0) / 1000000000).toFixed(2)}B
                    </span>
                    <span className="font-paragraph text-sm text-right">
                      ${((crypto.total_volume || 0) / 1000000).toFixed(2)}M
                    </span>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border border-gridline">
                <p className="font-paragraph text-subtletext">No cryptocurrency data available</p>
              </div>
            )}
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
