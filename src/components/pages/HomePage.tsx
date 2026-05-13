// HPI 1.7-V
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import Image from '@/components/ui/CleanImage';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Activity, ArrowRight, BarChart3, Database, Globe, LineChart, Lock, TrendingUp } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const revealText = {
  hidden: { y: "100%" },
  visible: { y: "0%", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

// --- Components ---

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen flex flex-col border-b border-gridline bg-background">
      {/* Top Split Section */}
      <div className="flex-1 grid lg:grid-cols-2 min-h-[50vh]">
        {/* Left: Title Area */}
        <div className="border-b lg:border-b-0 lg:border-r border-gridline p-8 md:p-16 flex flex-col justify-end relative overflow-hidden">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="relative z-10"
          >
            <div className="overflow-hidden mb-2">
              <motion.h1 variants={revealText} className="font-heading text-6xl md:text-8xl lg:text-9xl leading-[0.9] uppercase tracking-tighter text-foreground">
                Crypto
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-2">
              <motion.h1 variants={revealText} className="font-heading text-6xl md:text-8xl lg:text-9xl leading-[0.9] uppercase tracking-tighter text-foreground">
                Time Series
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1 variants={revealText} className="font-heading text-6xl md:text-8xl lg:text-9xl leading-[0.9] uppercase tracking-tighter text-foreground">
                Analytics
              </motion.h1>
            </div>
          </motion.div>

          {/* Decorative Grid Background */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
               style={{ backgroundImage: 'linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
          </div>
        </div>

        {/* Right: Context & CTA */}
        <div className="p-8 md:p-16 flex flex-col justify-center lg:justify-end items-start bg-background relative">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-xl"
          >
            <p className="font-paragraph text-lg md:text-xl leading-relaxed text-subtletext mb-8">
              This is the space where algorithmic precision meets market volatility.
              Showcase the power of predictive modeling and underline any important or unique features of our time-series analysis engine.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="rounded-none border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground transition-all duration-300 uppercase tracking-widest text-xs px-8 h-14">
                  Launch Dashboard
                </Button>
              </Link>
              <Link to="/cryptocurrencies">
                <Button variant="ghost" size="lg" className="rounded-none border-b border-foreground hover:bg-transparent px-0 h-14 rounded-none hover:opacity-50 transition-opacity uppercase tracking-widest text-xs">
                  Explore Data Index <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom: Full Width Image */}
      <div className="h-[40vh] lg:h-[50vh] w-full relative overflow-hidden border-t border-gridline group">
        <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
           <Image
             src="https://static.wixstatic.com/media/be1400_bf7143a0481341fdbc528b0f723f658f~mv2.png?originWidth=1152&originHeight=576"
             alt="Abstract data visualization of cryptocurrency markets"
             className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
           />
        </motion.div>
        <div className="absolute inset-0 bg-black/10" />
      </div>
    </section>
  );
};

const TickerSection = () => {
  return (
    <div className="w-full border-b border-gridline bg-foreground text-background overflow-hidden py-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="font-heading text-sm md:text-base uppercase tracking-[0.2em] mx-8 flex items-center gap-4">
            <span className="w-2 h-2 bg-background rounded-full"></span>
            Predictive Modeling
            <span className="w-2 h-2 bg-background rounded-full"></span>
            Real-Time Analysis
            <span className="w-2 h-2 bg-background rounded-full"></span>
            Market Intel
          </span>
        ))}
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      variants={fadeInUp}
      className="group border-r border-b border-gridline p-10 md:p-14 flex flex-col justify-between min-h-[400px] hover:bg-foreground hover:text-background transition-colors duration-500 relative overflow-hidden"
    >
      <div className="absolute top-6 right-6 font-heading text-xs opacity-30 group-hover:opacity-100 transition-opacity">
        0{index + 1}
      </div>
      <div className="mb-8">
        <Icon className="w-12 h-12 stroke-1 group-hover:stroke-background transition-colors duration-500" />
      </div>
      <div>
        <h3 className="font-heading text-2xl uppercase tracking-wider mb-4 group-hover:translate-x-2 transition-transform duration-300">
          {title}
        </h3>
        <p className="font-paragraph text-sm leading-relaxed opacity-70 group-hover:opacity-90 max-w-xs">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const FeaturesGrid = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Trend Analysis',
      description: 'Identify market patterns and price movements with advanced technical indicators and historical data analysis.'
    },
    {
      icon: BarChart3,
      title: 'Statistical Models',
      description: 'Apply regression analysis, time series forecasting, and volatility modeling to predict market behavior.'
    },
    {
      icon: LineChart,
      title: 'Interactive Charts',
      description: 'Visualize complex data sets with dynamic charts, customizable timeframes, and multi-asset comparisons.'
    },
    {
      icon: Database,
      title: 'Comprehensive Data',
      description: 'Access extensive historical records, real-time updates, and detailed metrics for informed decision-making.'
    }
  ];

  return (
    <section className="w-full max-w-[120rem] mx-auto border-l border-gridline">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} index={i} />
        ))}
      </motion.div>
    </section>
  );
};

const StickyDeepDive = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="w-full max-w-[120rem] mx-auto border-l border-r border-gridline relative">
      <div className="flex flex-col lg:flex-row">
        {/* Sticky Header */}
        <div className="lg:w-1/3 lg:h-screen lg:sticky lg:top-0 border-b lg:border-b-0 lg:border-r border-gridline bg-background z-10 flex flex-col justify-between p-12 md:p-16">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="inline-block px-3 py-1 border border-foreground rounded-full text-xs uppercase tracking-widest mb-6"
            >
              System Capabilities
            </motion.span>

            <p className="font-paragraph text-subtletext text-lg max-w-xs">
              Our platform aggregates data from multiple sources to provide comprehensive market insights.
            </p>
          </div>
          <div className="hidden lg:block">
             <div className="w-full h-[1px] bg-gridline mb-4 relative overflow-hidden">
                <motion.div style={{ scaleX: scrollYProgress, transformOrigin: "left" }} className="absolute inset-0 bg-foreground" />
             </div>
             <span className="font-heading text-xs uppercase tracking-widest">Scroll Progress</span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="lg:w-2/3 bg-background">
          {[
            {
              title: "Real-Time Insights",
              desc: "Access comprehensive cryptocurrency market data with historical price trends, volume analysis, and market capitalization tracking across multiple digital assets.",
              icon: Activity,
              img: "https://static.wixstatic.com/media/be1400_479329786705484eb6d6ad29b94c9a9a~mv2.png?originWidth=1152&originHeight=768"
            },
            {
              title: "Predictive Analytics",
              desc: "Leverage advanced statistical models and machine learning algorithms to forecast market movements and identify trading opportunities with high confidence intervals.",
              icon: Lock,
              img: "https://static.wixstatic.com/media/be1400_07d417d75aca4432aee64f76de920ee9~mv2.png?originWidth=1152&originHeight=768"
            },
            {
              title: "Global Data Index",
              desc: "A unified interface for global market data, normalizing disparate sources into a single, coherent stream of actionable intelligence for the modern trader.",
              icon: Globe,
              img: "https://static.wixstatic.com/media/be1400_3fa1aa06e87b417096f2f8a26a23c748~mv2.png?originWidth=1152&originHeight=768"
            }
          ].map((item, idx) => (
            <div key={idx} className="min-h-[80vh] border-b border-gridline p-12 md:p-20 flex flex-col justify-center group hover:bg-neutral-50 transition-colors duration-500">
              <div className="max-w-2xl">
                <div className="mb-8 p-4 border border-gridline w-fit rounded-full group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-4xl md:text-5xl uppercase tracking-wide mb-6">
                  {item.title}
                </h3>
                <p className="font-paragraph text-xl text-subtletext leading-relaxed mb-12">
                  {item.desc}
                </p>
                <div className="w-full h-[400px] overflow-hidden relative border border-gridline">
                  <Image
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VisualBreather = () => {
  return (
    <section className="w-full h-screen relative overflow-hidden flex items-center justify-center border-b border-gridline">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://static.wixstatic.com/media/be1400_d97703d3cdcc46e690a2125eaa551c24~mv2.png?originWidth=1152&originHeight=896"
          alt="Atmospheric background"
          className="w-full h-full object-cover filter grayscale brightness-50"
        />
      </div>
      <div className="relative z-10 text-center px-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="font-heading text-5xl md:text-7xl lg:text-9xl text-background uppercase tracking-tighter mix-blend-difference"
        >
          Precision in<br/>Every Pixel
        </motion.h2>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="w-full max-w-[120rem] mx-auto bg-foreground text-background py-32 px-8 md:px-16 border-b border-gridline relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-white/20" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-5xl md:text-7xl uppercase tracking-wider mb-8">
            Start Analyzing Today
          </h2>
          <p className="font-paragraph text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto">
            Access powerful analytics tools designed for traders, investors, and researchers. Make data-driven decisions with confidence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/dashboard">
              <Button size="lg" className="bg-background text-foreground hover:bg-gray-200 text-base px-12 py-8 rounded-none uppercase tracking-widest w-full sm:w-auto">
                Access Dashboard
              </Button>
            </Link>
            <Link to="/cryptocurrencies">
              <Button variant="outline" size="lg" className="border-background text-background hover:bg-background hover:text-foreground text-base px-12 py-8 rounded-none uppercase tracking-widest w-full sm:w-auto">
                View Market Data
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-10 w-32 h-32 border border-white/10 rounded-full opacity-50 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 border border-white/5 rounded-full opacity-50 pointer-events-none" />
    </section>
  );
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background overflow-x-clip">
      <Header />

      <main className="flex flex-col w-full">
        <HeroSection />
        <TickerSection />
        <FeaturesGrid />
        <StickyDeepDive />
        <VisualBreather />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
