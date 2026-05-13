import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, BarChart3, Globe, ExternalLink } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { getCryptoById, getCryptoHistory, CoinGeckoMarketData } from '@/services/coingecko';

export default function CryptocurrencyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [crypto, setCrypto] = useState<CoinGeckoMarketData | null>(null);
  const [historicalData, setHistoricalData] = useState<Array<{ day: string; price: number }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    if (!id) return;
    setIsLoading(true);
    const [cryptoData, historyData] = await Promise.all([
      getCryptoById(id),
      getCryptoHistory(id, 30)
    ]);
    
    setCrypto(cryptoData);
    
    // Transform historical data for chart
    if (historyData?.prices) {
      const chartData = historyData.prices.map((price, index) => ({
        day: `Day ${index + 1}`,
        price: price[1]
      }));
      setHistoricalData(chartData);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-12">
        {/* Back Button */}
        <Link to="/cryptocurrencies">
          <Button variant="outline" className="mb-8 uppercase tracking-wider">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
        </Link>

        <div className="min-h-[600px]">
          {isLoading ? (
            <div className="flex items-center justify-center h-[600px]">
              <LoadingSpinner />
            </div>
          ) : !crypto ? (
            <div className="text-center py-20 border border-gridline">
              <p className="font-heading text-2xl uppercase tracking-wider mb-4">
                Cryptocurrency Not Found
              </p>
              <Link to="/cryptocurrencies">
                <Button className="uppercase tracking-wider">
                  View All Cryptocurrencies
                </Button>
              </Link>
            </div>
          ) : (
            <>
              {/* Header Section */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="border-b border-gridline pb-12 mb-12"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  {crypto.image && (
                    <Image 
                      src={crypto.image} 
                      alt={crypto.name || 'Cryptocurrency'} 
                      width={120}
                      className="w-24 h-24 md:w-32 md:h-32 object-contain"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl uppercase tracking-wider mb-2">
                          {crypto.name || 'N/A'}
                        </h1>
                        <p className="font-paragraph text-xl text-subtletext">
                          {crypto.symbol?.toUpperCase() || 'N/A'}
                        </p>
                      </div>
                      {crypto.market_cap_rank && (
                        <span className="font-heading text-2xl text-subtletext">
                          #{crypto.market_cap_rank}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Price Stats */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid md:grid-cols-3 gap-6 mb-12"
              >
                <div className="border border-gridline p-8 bg-background">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-foreground" />
                    <h3 className="font-heading text-xs uppercase tracking-wider text-subtletext">
                      Current Price
                    </h3>
                  </div>
                  <p className="font-heading text-4xl">
                    ${crypto.current_price?.toLocaleString() || '0'}
                  </p>
                </div>

                <div className="border border-gridline p-8 bg-background">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="w-6 h-6 text-foreground" />
                    <h3 className="font-heading text-xs uppercase tracking-wider text-subtletext">
                      Market Cap
                    </h3>
                  </div>
                  <p className="font-heading text-4xl">
                    ${((crypto.market_cap || 0) / 1000000000).toFixed(2)}B
                  </p>
                </div>

                <div className="border border-gridline p-8 bg-background">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="w-6 h-6 text-foreground" />
                    <h3 className="font-heading text-xs uppercase tracking-wider text-subtletext">
                      24h Volume
                    </h3>
                  </div>
                  <p className="font-heading text-4xl">
                    ${((crypto.total_volume || 0) / 1000000).toFixed(2)}M
                  </p>
                </div>
              </motion.section>

              {/* Price Chart */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="border border-gridline p-8 mb-12"
              >
                <h2 className="font-heading text-3xl uppercase tracking-wider mb-8">
                  PRICE HISTORY (30 DAYS)
                </h2>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#666666" 
                      style={{ fontSize: '12px' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis 
                      stroke="#666666" 
                      style={{ fontSize: '12px' }}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#111111', 
                        border: '1px solid #333333',
                        color: '#FFFFFF'
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#111111" 
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.section>

              {/* Additional Info */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="grid md:grid-cols-2 gap-8"
              >
                {/* Links */}
                <div className="border border-gridline p-8">
                  <h2 className="font-heading text-2xl uppercase tracking-wider mb-6">
                    RESOURCES
                  </h2>
                  <div className="space-y-4">
                    <p className="font-paragraph text-sm text-subtletext">
                      Real-time data provided by CoinGecko API
                    </p>
                  </div>
                </div>

                {/* Market Stats */}
                <div className="border border-gridline p-8 bg-primary text-primary-foreground">
                  <h2 className="font-heading text-2xl uppercase tracking-wider mb-6">
                    MARKET STATISTICS
                  </h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gridline">
                      <span className="font-paragraph text-sm uppercase tracking-wider opacity-70">
                        Market Rank
                      </span>
                      <span className="font-heading text-lg">
                        #{crypto.market_cap_rank || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gridline">
                      <span className="font-paragraph text-sm uppercase tracking-wider opacity-70">
                        Market Cap
                      </span>
                      <span className="font-heading text-lg">
                        ${((crypto.market_cap || 0) / 1000000000).toFixed(2)}B
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-gridline">
                      <span className="font-paragraph text-sm uppercase tracking-wider opacity-70">
                        24h Volume
                      </span>
                      <span className="font-heading text-lg">
                        ${((crypto.total_volume || 0) / 1000000).toFixed(2)}M
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-paragraph text-sm uppercase tracking-wider opacity-70">
                        Current Price
                      </span>
                      <span className="font-heading text-lg">
                        ${crypto.current_price?.toLocaleString() || '0'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.section>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
