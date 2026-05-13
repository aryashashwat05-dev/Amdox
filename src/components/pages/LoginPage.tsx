import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/SimpleButton';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background overflow-x-clip">
      <Header />

      <main className="flex flex-col w-full">
        <section className="w-full min-h-[calc(100vh-200px)] flex items-center justify-center border-b border-gridline bg-background">
          <div className="max-w-[120rem] mx-auto px-8 md:px-16 py-32 w-full">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-8 p-4 border border-gridline w-fit rounded-full">
                  <Lock className="w-8 h-8" />
                </div>
                <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
                  Unlock Your Analytics
                </h1>
                <p className="font-paragraph text-lg md:text-xl text-subtletext leading-relaxed mb-8 max-w-xl">
                  Sign in to access exclusive dashboards, predictive analytics, and real-time market insights. Join traders and investors making data-driven decisions.
                </p>
                <div className="space-y-4 max-w-xl">
                  <p className="font-paragraph text-sm text-subtletext">
                    ✓ Real-time cryptocurrency data
                  </p>
                  <p className="font-paragraph text-sm text-subtletext">
                    ✓ Advanced predictive models
                  </p>
                  <p className="font-paragraph text-sm text-subtletext">
                    ✓ Interactive market analysis
                  </p>
                  <p className="font-paragraph text-sm text-subtletext">
                    ✓ Personalized dashboard
                  </p>
                </div>
              </motion.div>

              {/* Right: Login Card */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="border border-gridline p-12 md:p-16 bg-background"
              >
                <div className="mb-12">
                  <h2 className="font-heading text-3xl md:text-4xl uppercase tracking-wider mb-2">
                    Sign In
                  </h2>
                  <p className="font-paragraph text-subtletext">
                    Access your personalized analytics dashboard
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="font-paragraph text-sm text-subtletext mb-4">
                      Click the button below to securely sign in with your account.
                    </p>
                  </div>

                  <Button
                    onClick={handleLogin}
                    size="lg"
                    className="w-full rounded-none border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground transition-all duration-300 uppercase tracking-widest text-sm px-8 h-14 group"
                  >
                    Sign In Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <div className="pt-6 border-t border-gridline">
                    <p className="font-paragraph text-xs text-subtletext text-center">
                      Don't have an account? You can create one during the sign-in process.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Grid Background */}
            <div
              className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
