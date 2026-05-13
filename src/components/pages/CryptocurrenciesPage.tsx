import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { getTopCryptos, CoinGeckoMarketData } from '@/services/coingecko';

export default function CryptocurrenciesPage() {
  const [cryptos, setCryptos] = useState<CoinGeckoMarketData[]>([]);
  const [filteredCryptos, setFilteredCryptos] = useState<CoinGeckoMarketData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'rank' | 'price' | 'marketCap' | 'volume'>('rank');
  const limit = 5;

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterAndSortCryptos();
  }, [cryptos, searchTerm, sortBy]);

  const loadData = async () => {
    setIsLoading(true);
    const result = await getTopCryptos(limit);
    setCryptos(result);
    setIsLoading(false);
  };

  const filterAndSortCryptos = () => {
    let filtered = [...cryptos];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(crypto => 
        crypto.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crypto.symbol?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rank':
          return (a.market_cap_rank || 999) - (b.market_cap_rank || 999);
        case 'price':
          return (b.current_price || 0) - (a.current_price || 0);
        case 'marketCap':
          return (b.market_cap || 0) - (a.market_cap || 0);
        case 'volume':
          return (b.total_volume || 0) - (a.total_volume || 0);
        default:
          return 0;
      }
    });

    setFilteredCryptos(filtered);
  };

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
            CRYPTOCURRENCY DATA
          </h1>
          <p className="font-paragraph text-lg text-subtletext max-w-3xl">
            Comprehensive market data for digital assets including real-time prices, market capitalization, and trading volumes.
          </p>
        </motion.div>
      </section>

      {/* Filters Section */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-12 border-b border-gridline">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-subtletext" />
            <Input
              type="text"
              placeholder="Search by name or symbol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 border-gridline font-paragraph uppercase tracking-wider"
            />
          </div>

          {/* Sort */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={sortBy === 'rank' ? 'default' : 'outline'}
              onClick={() => setSortBy('rank')}
              className="uppercase tracking-wider text-xs"
            >
              Rank
            </Button>
            <Button
              variant={sortBy === 'price' ? 'default' : 'outline'}
              onClick={() => setSortBy('price')}
              className="uppercase tracking-wider text-xs"
            >
              Price
            </Button>
            <Button
              variant={sortBy === 'marketCap' ? 'default' : 'outline'}
              onClick={() => setSortBy('marketCap')}
              className="uppercase tracking-wider text-xs"
            >
              Market Cap
            </Button>
            <Button
              variant={sortBy === 'volume' ? 'default' : 'outline'}
              onClick={() => setSortBy('volume')}
              className="uppercase tracking-wider text-xs"
            >
              Volume
            </Button>
          </div>
        </div>
      </section>

      {/* Cryptocurrency Grid */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16">
        <div className="min-h-[600px]">
          {isLoading ? null : filteredCryptos.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCryptos.map((crypto, index) => (
                <motion.div
                  key={crypto.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link to={`/cryptocurrencies/${crypto.id}`}>
                    <div className="border border-gridline p-8 bg-background hover:bg-primary hover:text-primary-foreground transition-colors duration-300 h-full">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                          {crypto.image && (
                            <Image 
                              src={crypto.image} 
                              alt={crypto.name || 'Cryptocurrency'} 
                              width={48}
                              className="w-12 h-12 object-contain"
                            />
                          )}
                          <div>
                            <h3 className="font-heading text-xl uppercase tracking-wider">
                              {crypto.name || 'N/A'}
                            </h3>
                            <p className="font-paragraph text-sm opacity-70">
                              {crypto.symbol?.toUpperCase() || 'N/A'}
                            </p>
                          </div>
                        </div>
                        {crypto.market_cap_rank && (
                          <span className="font-heading text-xs opacity-50">
                            #{crypto.market_cap_rank}
                          </span>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="font-paragraph text-xs uppercase tracking-wider opacity-70 mb-1">
                            Current Price
                          </p>
                          <p className="font-heading text-2xl">
                            ${crypto.current_price?.toLocaleString() || '0'}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="font-paragraph text-xs uppercase tracking-wider opacity-70 mb-1">
                              Market Cap
                            </p>
                            <p className="font-paragraph text-sm">
                              ${((crypto.market_cap || 0) / 1000000000).toFixed(2)}B
                            </p>
                          </div>
                          <div>
                            <p className="font-paragraph text-xs uppercase tracking-wider opacity-70 mb-1">
                              24h Volume
                            </p>
                            <p className="font-paragraph text-sm">
                              ${((crypto.total_volume || 0) / 1000000).toFixed(2)}M
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-gridline">
              <Filter className="w-16 h-16 mx-auto mb-6 text-subtletext" />
              <p className="font-heading text-xl uppercase tracking-wider mb-2">
                No Results Found
              </p>
              <p className="font-paragraph text-subtletext">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
