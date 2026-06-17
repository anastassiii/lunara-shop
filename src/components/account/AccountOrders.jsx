import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';

const statusColors = {
  pending: 'text-amber-600 bg-amber-50',
  confirmed: 'text-blue-600 bg-blue-50',
  shipped: 'text-purple-600 bg-purple-50',
  delivered: 'text-green-600 bg-green-50',
};

const statusLabels = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
};

export default function AccountOrders({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <Package className="w-10 h-10 text-muted-foreground/30 mx-auto mb-4" />
        <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
        <Link
          to="/shop"
          className="inline-block text-[11px] uppercase tracking-[0.2em] border-b border-foreground pb-0.5 hover:text-accent hover:border-accent transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map(order => (
        <div key={order.id} className="border border-border p-5 lg:p-6 hover:border-foreground/30 transition-colors">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] mb-1">
                Order #{order.id?.slice(-6).toUpperCase()}
              </p>
              <p className="text-xs text-muted-foreground">
                {order.created_date ? new Date(order.created_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-sm font-medium ${statusColors[order.status] || 'text-muted-foreground bg-muted'}`}>
                {statusLabels[order.status] || order.status}
              </span>
              <span className="font-display text-lg">${order.total}</span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-2">
            {order.items?.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground">{item.quantity}×</span>
                  <span>{item.name}</span>
                  {item.size && <span className="text-muted-foreground text-xs">({item.size})</span>}
                </div>
                <span className="text-muted-foreground">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {order.shipping_address?.city && (
            <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
              Ships to: {order.shipping_address.city}, {order.shipping_address.country}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}