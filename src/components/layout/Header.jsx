import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/lib/AuthContext';

import SearchOverlay from './SearchOverlay';


const navLinks = [
  { label: 'Shop', path: '/shop' },
  { label: 'Collections', path: '/shop?new=true' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];


export default function Header() {

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);


  const { user } = useAuth();

  const { totalItems, setIsOpen } = useCart();
  const { wishlist } = useWishlist();

  const location = useLocation();


  useEffect(() => {
    setIsAuthed(!!user);
  }, [user]);


  useEffect(() => {

    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);

  }, []);



  useEffect(() => {
    setMobileOpen(false);
  }, [location]);



  return (
    <>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="flex items-center justify-between h-16 lg:h-20">


            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5"/>
            </button>



            <Link
              to="/"
              className="font-display text-2xl lg:text-3xl tracking-wider"
            >
              LUNARA
            </Link>



            <nav className="hidden lg:flex items-center gap-10">

              {navLinks.map(link => (

                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>

              ))}

            </nav>




            <div className="flex items-center gap-3">


              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 hover:text-accent transition-colors"
              >
                <Search className="w-[18px] h-[18px]"/>
              </button>



              <Link
                to="/wishlist"
                className="p-2 hover:text-accent transition-colors relative"
              >

                <Heart className="w-[18px] h-[18px]"/>


                {wishlist.length > 0 && (

                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-accent-foreground text-[9px] rounded-full flex items-center justify-center">

                    {wishlist.length}

                  </span>

                )}

              </Link>




              <Link
                to={isAuthed ? "/account" : "/login"}
                className="p-2 hover:text-accent transition-colors"
              >

                <User className="w-[18px] h-[18px]"/>

              </Link>




              <button
                onClick={() => setIsOpen(true)}
                className="p-2 hover:text-accent transition-colors relative"
              >

                <ShoppingBag className="w-[18px] h-[18px]"/>


                {totalItems > 0 && (

                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-accent-foreground text-[9px] rounded-full flex items-center justify-center">

                    {totalItems}

                  </span>

                )}

              </button>


            </div>

          </div>

        </div>

      </header>



      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />




      <AnimatePresence>

        {mobileOpen && (

          <>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
              onClick={() => setMobileOpen(false)}
            />



            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                type: 'tween',
                ease: [0.22,1,0.36,1],
                duration:0.5
              }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-background z-[70] p-8"
            >


              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-6 right-6 p-2"
              >
                <X className="w-5 h-5"/>
              </button>



              <Link
                to="/"
                className="font-display text-2xl tracking-wider block mb-12"
              >
                LUNARA
              </Link>




              <nav className="flex flex-col gap-6">

                {navLinks.map(link => (

                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-lg font-heading tracking-wide text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>

                ))}

              </nav>


            </motion.div>

          </>

        )}

      </AnimatePresence>


    </>
  );
}