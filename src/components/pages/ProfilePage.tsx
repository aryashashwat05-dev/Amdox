import { useMember } from '@/integrations';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MemberProtectedRoute } from '@/components/ui/member-protected-route';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

function ProfileContent() {
  const { member, actions } = useMember();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return 'N/A';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background overflow-x-clip">
      <Header />

      <main className="flex flex-col w-full">
        <section className="w-full min-h-[calc(100vh-200px)] flex items-center justify-center border-b border-gridline bg-background">
          <div className="max-w-[120rem] mx-auto px-8 md:px-16 py-32 w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-12">
                <h1 className="font-heading text-6xl md:text-7xl uppercase tracking-tighter leading-[0.9] mb-4">
                  Your Profile
                </h1>
                <p className="font-paragraph text-lg text-subtletext">
                  Manage your account information
                </p>
              </div>

              {/* Profile Card */}
              <div className="border border-gridline p-12 md:p-16 bg-background">
                <div className="space-y-8">
                  {/* Profile Header */}
                  <div className="flex items-start gap-6 pb-8 border-b border-gridline">
                    <div className="p-4 border border-gridline rounded-full">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="font-heading text-2xl uppercase tracking-wider mb-2">
                        {member?.profile?.nickname || member?.contact?.firstName || 'User'}
                      </h2>
                      <p className="font-paragraph text-subtletext">
                        Account verified and active
                      </p>
                    </div>
                  </div>

                  {/* Profile Information */}
                  <div className="space-y-6">
                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <Mail className="w-5 h-5 mt-1 text-subtletext flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-paragraph text-xs uppercase tracking-widest text-subtletext mb-2">
                          Email Address
                        </p>
                        <p className="font-paragraph text-base">
                          {member?.loginEmail || 'N/A'}
                        </p>
                      </div>
                    </div>

                    {/* Name */}
                    {(member?.contact?.firstName || member?.contact?.lastName) && (
                      <div className="flex items-start gap-4">
                        <User className="w-5 h-5 mt-1 text-subtletext flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-paragraph text-xs uppercase tracking-widest text-subtletext mb-2">
                            Full Name
                          </p>
                          <p className="font-paragraph text-base">
                            {[member?.contact?.firstName, member?.contact?.lastName].filter(Boolean).join(' ')}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Member Since */}
                    <div className="flex items-start gap-4">
                      <Calendar className="w-5 h-5 mt-1 text-subtletext flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-paragraph text-xs uppercase tracking-widest text-subtletext mb-2">
                          Member Since
                        </p>
                        <p className="font-paragraph text-base">
                          {formatDate(member?._createdDate)}
                        </p>
                      </div>
                    </div>

                    {/* Last Login */}
                    <div className="flex items-start gap-4">
                      <Calendar className="w-5 h-5 mt-1 text-subtletext flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-paragraph text-xs uppercase tracking-widest text-subtletext mb-2">
                          Last Login
                        </p>
                        <p className="font-paragraph text-base">
                          {formatDate(member?.lastLoginDate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-8 border-t border-gridline space-y-4">
                    <Link to="/dashboard" className="block">
                      <Button
                        size="lg"
                        className="w-full rounded-none border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground transition-all duration-300 uppercase tracking-widest text-sm px-8 h-14"
                      >
                        Back to Dashboard
                      </Button>
                    </Link>
                    <button
                      onClick={actions.logout}
                      className="w-full flex items-center justify-center gap-2 rounded-none border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-destructiveforeground transition-all duration-300 uppercase tracking-widest text-sm px-8 h-14 font-paragraph"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <MemberProtectedRoute messageToSignIn="Sign in to view your profile">
      <ProfileContent />
    </MemberProtectedRoute>
  );
}
