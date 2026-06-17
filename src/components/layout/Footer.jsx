import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="font-display text-2xl tracking-wider">
              LUNARA
            </Link>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-xs">
              Timeless jewelry designed with simplicity, crafted with meaning.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] mb-5 font-medium">Shop</h4>
            <div className="flex flex-col gap-3">
              <Link to="/shop" className="text-sm text-muted-foreground hover:text-foreground transition-colors">All Jewelry</Link>
              <Link to="/shop?category=rings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Rings</Link>
              <Link to="/shop?category=necklaces" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Necklaces</Link>
              <Link to="/shop?category=earrings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Earrings</Link>
              <Link to="/shop?category=bracelets" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Bracelets</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] mb-5 font-medium">Company</h4>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Our Story</Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] mb-5 font-medium">Contact</h4>
            <div className="flex flex-col gap-3">
              <span className="text-sm text-muted-foreground">hello@lunara.com</span>
              <span className="text-sm text-muted-foreground">Instagram</span>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-border mt-16 pt-12 mb-12">
          <div className="max-w-xl mx-auto text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] text-accent block mb-3">Stay in the Loop</span>
            <h3 className="font-display text-2xl tracking-wide mb-2">New Collections & Offers</h3>
            <p className="text-sm text-muted-foreground mb-6">Be the first to discover new arrivals and exclusive promotions.</p>
            {submitted ? (
              <div className="flex items-center justify-center gap-2 text-sm text-foreground py-3">
                <Check className="w-4 h-4 text-accent" />
                Thank you! You're now subscribed.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0 max-w-sm mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-foreground text-background px-5 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-60 flex items-center gap-2 whitespace-nowrap"
                >
                  {loading ? <span className="w-4 h-4 border border-background/40 border-t-background rounded-full animate-spin inline-block" /> : <Send className="w-3.5 h-3.5" />}
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} LUNARA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground">Privacy Policy</span>
            <span className="text-xs text-muted-foreground">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}