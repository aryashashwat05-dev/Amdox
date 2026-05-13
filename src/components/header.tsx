import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/SimpleButton';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <header className="w-full bg-primary text-primary-foreground border-b border-gridline sticky top-0 z-50">
      <div className="max-w-[120rem] mx-auto px-8 md:px-16 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="font-heading text-xl md:text-2xl uppercase tracking-wider hover:opacity-80 transition-opacity">
            CRYPTO ANALYTICS
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
                  Dashboard
                </Link>
                <Link to="/cryptocurrencies" className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
                  Cryptocurrencies
                </Link>
                <Link to="/predictions" className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
                  Predictions
                </Link>
              </>
            )}
            <Link to="/contact">
              <Button variant="secondary" size="sm" className="uppercase tracking-wider">
                Contact
              </Button>
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="secondary" size="sm" className="uppercase tracking-wider">
                  Sign In
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-6 pt-6 border-t border-gridline flex flex-col gap-4">
            <Link 
              to="/" 
              className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link 
                  to="/dashboard" 
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/cryptocurrencies" 
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Cryptocurrencies
                </Link>
                <Link 
                  to="/predictions" 
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Predictions
                </Link>
              </>
            )}
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" size="sm" className="uppercase tracking-wider w-full">
                Contact
              </Button>
            </Link>
            {isAuthenticated ? (
              <>
                <Link 
                  to="/profile" 
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="font-paragraph text-sm uppercase tracking-wider hover:opacity-70 transition-opacity py-2 text-left"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="sm" className="uppercase tracking-wider w-full">
                  Sign In
                </Button>
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
