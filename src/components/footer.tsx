import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-primary text-primary-foreground border-t border-gridline">
      <div className="max-w-[120rem] mx-auto px-8 md:px-16 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading text-xl uppercase tracking-wider mb-6">
              CRYPTO ANALYTICS
            </h3>
            <p className="font-paragraph text-sm leading-relaxed opacity-80">
              Advanced time series analysis and predictive modeling for cryptocurrency markets.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-wider mb-6">
              PLATFORM
            </h4>
            <nav className="flex flex-col gap-3">
              <Link to="/dashboard" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                Analytics Dashboard
              </Link>
              <Link to="/cryptocurrencies" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                Cryptocurrency Data
              </Link>
              <Link to="/#features" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                Features
              </Link>
            </nav>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-wider mb-6">
              RESOURCES
            </h4>
            <nav className="flex flex-col gap-3">
              <Link to="/#about" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                About
              </Link>
              <Link to="/contact" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                Contact
              </Link>
              <Link to="/#methodology" className="font-paragraph text-sm hover:opacity-70 transition-opacity">
                Methodology
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-wider mb-6">
              CONNECT
            </h4>
            <div className="flex flex-col gap-3 font-paragraph text-sm opacity-80">
              <p>Data-driven insights</p>
              <p>Real-time analytics</p>
              <p>Market intelligence</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gridline flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-paragraph text-xs text-subtletext">
            © {new Date().getFullYear()} Crypto Analytics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/#privacy" className="font-paragraph text-xs text-subtletext hover:opacity-70 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="/#terms" className="font-paragraph text-xs text-subtletext hover:opacity-70 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
