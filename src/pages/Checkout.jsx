import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import FadeIn from '@/components/shared/FadeIn';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    email: '',
    country: '',
    city: '',
    address: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitting(true);

  try {
    await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: form.email,
        items: items.map(i => ({
          product_id: i.product_id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          size: i.size,
        })),
        total: subtotal,
        shipping_address: {
          country: form.country,
          city: form.city,
          address: form.address,
          zip: form.zip,
        },
        status: 'pending',
      }),
    });

    clearCart();
    navigate('/order-confirmed');
  } catch (error) {
    console.error('Order error:', error);
  } finally {
    setSubmitting(false);
  }
};
  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center max-w-md mx-auto px-6">
        <h1 className="font-display text-3xl mb-4">Your cart is empty</h1>
        <a href="/shop" className="text-sm text-muted-foreground underline">Continue shopping</a>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <FadeIn>
          <h1 className="font-display text-3xl md:text-4xl tracking-wide text-center mb-14">
            Checkout
          </h1>
        </FadeIn>

        <form onSubmit={handleSubmit} className="space-y-16">
          {/* Contact */}
          <FadeIn delay={0.1}>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] mb-6 font-medium">
                Contact Information
              </h3>
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
              />
            </div>
          </FadeIn>

          {/* Shipping */}
          <FadeIn delay={0.15}>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] mb-6 font-medium">
                Shipping Address
              </h3>
              <div className="space-y-4">
                <input
                  placeholder="Country"
                  required
                  value={form.country}
                  onChange={(e) => update('country', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="City"
                    required
                    value={form.city}
                    onChange={(e) => update('city', e.target.value)}
                    className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                  />
                  <input
                    placeholder="ZIP Code"
                    value={form.zip}
                    onChange={(e) => update('zip', e.target.value)}
                    className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                  />
                </div>
                <input
                  placeholder="Address"
                  required
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
          </FadeIn>

          {/* Payment */}
          <FadeIn delay={0.2}>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] mb-6 font-medium">
                Payment
              </h3>
              <div className="space-y-4">
                <input
                  placeholder="Card Number"
                  required
                  value={form.cardNumber}
                  onChange={(e) => update('cardNumber', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="MM / YY"
                    required
                    value={form.cardExpiry}
                    onChange={(e) => update('cardExpiry', e.target.value)}
                    className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                  />
                  <input
                    placeholder="CVC"
                    required
                    value={form.cardCvc}
                    onChange={(e) => update('cardCvc', e.target.value)}
                    className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                  />
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Summary */}
          <FadeIn delay={0.25}>
            <div className="border-t border-border pt-8">
              <h3 className="text-[11px] uppercase tracking-[0.2em] mb-6 font-medium">
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={`${item.product_id}-${item.size}`} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-display text-lg pt-2">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </FadeIn>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-foreground text-background py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-50"
          >
            {submitting ? 'Processing...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}