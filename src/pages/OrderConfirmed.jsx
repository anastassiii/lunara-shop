import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrderConfirmed() {
  return (
    <div className="pt-32 pb-20 text-center max-w-md mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
        <h1 className="font-display text-3xl md:text-4xl tracking-wide mb-4">
          Thank You
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-10">
          Your order has been placed successfully. We'll send you a confirmation email shortly.
        </p>
        <Link
          to="/shop"
          className="inline-block border border-foreground px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-500"
        >
          Continue Shopping
        </Link>
      </motion.div>
    </div>
  );
}