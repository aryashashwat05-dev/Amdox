import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    alert('Thank you for your message. We will get back to you soon.');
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
            CONTACT US
          </h1>
          <p className="font-paragraph text-lg text-subtletext max-w-3xl">
            Get in touch with our team for inquiries about our analytics platform, data access, or partnership opportunities.
          </p>
        </motion.div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="border border-gridline p-8 md:p-12"
          >
            <h2 className="font-heading text-3xl uppercase tracking-wider mb-8">
              SEND A MESSAGE
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-paragraph text-sm uppercase tracking-wider mb-2 block">
                  Name
                </label>
                <Input 
                  type="text" 
                  required 
                  className="h-12 border-gridline"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-paragraph text-sm uppercase tracking-wider mb-2 block">
                  Email
                </label>
                <Input 
                  type="email" 
                  required 
                  className="h-12 border-gridline"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="font-paragraph text-sm uppercase tracking-wider mb-2 block">
                  Subject
                </label>
                <Input 
                  type="text" 
                  required 
                  className="h-12 border-gridline"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="font-paragraph text-sm uppercase tracking-wider mb-2 block">
                  Message
                </label>
                <Textarea 
                  required 
                  rows={6}
                  className="border-gridline resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>
              <Button type="submit" size="lg" className="w-full uppercase tracking-wider">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-primary text-primary-foreground p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <Mail className="w-8 h-8" />
                <h3 className="font-heading text-2xl uppercase tracking-wider">
                  EMAIL US
                </h3>
              </div>
              <p className="font-paragraph text-base leading-relaxed opacity-90">
                For general inquiries and support, reach out to our team. We typically respond within 24-48 hours.
              </p>
              <p className="font-paragraph text-lg mt-4">
                contact@cryptoanalytics.com
              </p>
            </div>

            <div className="border border-gridline p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <MessageSquare className="w-8 h-8" />
                <h3 className="font-heading text-2xl uppercase tracking-wider">
                  SUPPORT
                </h3>
              </div>
              <p className="font-paragraph text-base leading-relaxed text-foreground mb-6">
                Need technical assistance or have questions about our platform? Our support team is here to help.
              </p>
              <ul className="space-y-3 font-paragraph text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-subtletext">•</span>
                  <span>Platform technical support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-subtletext">•</span>
                  <span>Data access inquiries</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-subtletext">•</span>
                  <span>API integration assistance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-subtletext">•</span>
                  <span>Partnership opportunities</span>
                </li>
              </ul>
            </div>

            <div className="border border-gridline p-8 md:p-12 bg-background">
              <h3 className="font-heading text-2xl uppercase tracking-wider mb-4">
                OFFICE HOURS
              </h3>
              <div className="space-y-2 font-paragraph text-sm">
                <div className="flex justify-between">
                  <span className="text-subtletext">Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-subtletext">Saturday</span>
                  <span>10:00 AM - 4:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-subtletext">Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="w-full max-w-[120rem] mx-auto px-8 md:px-16 py-16 border-t border-gridline">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-4xl uppercase tracking-wider mb-6">
            PARTNERSHIP INQUIRIES
          </h2>
          <p className="font-paragraph text-base text-subtletext leading-relaxed mb-8">
            Interested in partnering with us or integrating our analytics platform into your services? We welcome collaboration opportunities with exchanges, trading platforms, research institutions, and financial services providers.
          </p>
          <Button size="lg" className="uppercase tracking-wider">
            Learn More About Partnerships
          </Button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
