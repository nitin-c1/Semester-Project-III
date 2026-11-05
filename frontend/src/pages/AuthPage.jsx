import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from '@/store/useToastStore';
import Button from '@/components/common/Button';
import { Store, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('priya@sweetcrumbs.in');
  const [password, setPassword] = useState('password123');
  const [businessName, setBusinessName] = useState('Sweet Crumbs Bakery');
  const [ownerName, setOwnerName] = useState('Priya Sharma');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login, resetOnboarding } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      login({
        name: ownerName,
        businessName: businessName,
        email: email,
      });

      if (!isLogin) {
        resetOnboarding();
        toast.success("Account Created!", "Let's set up your brand voice and Instagram connection.");
        navigate('/onboarding');
      } else {
        toast.success("Welcome back, Priya!", "Signed into Sweet Crumbs Bakery.");
        navigate('/');
      }
    }, 700);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      login({
        name: "Priya Sharma",
        businessName: "Sweet Crumbs Bakery",
        email: "priya.sharma@gmail.com",
      });
      toast.success("Google Sign-In Successful", "Logged in with Priya's Google Account.");
      navigate('/');
    }, 600);
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Left Banner: Warm SaaS Showcase */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-brand-900 via-indigo-950 to-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-peach-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Brand */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 via-indigo-500 to-peach-400 flex items-center justify-center text-white shadow-glow">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">MarketMate AI</h2>
            <p className="text-xs text-brand-200">The AI Marketing Assistant for Indian Small Businesses</p>
          </div>
        </div>

        {/* Testimonial & Metrics Showcase */}
        <div className="relative z-10 space-y-6 my-auto max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-brand-200 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-peach-400" />
            Loved by 1,400+ Retailers across Pune, Mumbai & Bangalore
          </div>

          <blockquote className="text-2xl font-bold leading-snug tracking-tight text-white/95">
            "MarketMate AI helped our Koregaon Park bakery sell out all 450 Diwali luxury hampers in 5 days flat. The Marathi & Hinglish captions feel so genuine!"
          </blockquote>

          <div className="flex items-center gap-4 pt-2">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&auto=format&fit=crop&q=80"
              alt="Priya Sharma"
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-peach-400/50"
            />
            <div>
              <div className="font-bold text-sm text-white">Priya Sharma</div>
              <div className="text-xs text-white/70">Founder & Chef, Sweet Crumbs Bakery, Pune</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/10">
            <div>
              <div className="text-2xl font-extrabold text-peach-300">3.4x</div>
              <div className="text-xs text-white/60">More Festive Sales</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-brand-300">12 hrs</div>
              <div className="text-xs text-white/60">Saved Weekly</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-emerald-300">100%</div>
              <div className="text-xs text-white/60">DLT & TRAI Compliant</div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-white/40 flex items-center justify-between relative z-10">
          <span>© 2026 MarketMate AI India</span>
          <span>Terms • Privacy • DLT Verification</span>
        </div>
      </div>

      {/* Right Form: Login / Signup Split */}
      <div className="flex-1 bg-warm-50 dark:bg-slate-950 flex flex-col justify-center items-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5 md:hidden mb-4">
              <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white">
                <Store className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-brand-700 dark:text-brand-400">MarketMate AI</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isLogin ? "Welcome back!" : "Start your 14-day free demo"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isLogin
                ? "Enter your credentials to access Sweet Crumbs Bakery's marketing cockpit."
                : "Create an account to automate festival bakes and customer messages."}
            </p>
          </div>

          {/* Social Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition font-medium text-sm shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Continue with Google
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
            <span className="flex-shrink mx-4 text-xs text-slate-400 uppercase font-medium">Or continue with email</span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Business / Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Sweet Crumbs Bakery"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Business Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@sweetcrumbs.in"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Password
                </label>
                {isLogin && (
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); toast.info("Password Reset", "Demo reset link sent to priya@sweetcrumbs.in"); }} className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
                    Forgot?
                  </a>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full mt-2"
              rightIcon={ArrowRight}
            >
              {isLogin ? "Sign In to Sweet Crumbs" : "Create My Account"}
            </Button>
          </form>

          {/* Toggle Login / Signup */}
          <div className="text-center text-sm text-slate-500 dark:text-slate-400 pt-2">
            {isLogin ? (
              <span>
                Don't have an account?{" "}
                <button
                  onClick={() => setIsLogin(false)}
                  className="font-bold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Sign Up Free
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button
                  onClick={() => setIsLogin(true)}
                  className="font-bold text-brand-600 dark:text-brand-400 hover:underline"
                >
                  Sign In
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
