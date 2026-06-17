import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('lunara_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('lunara_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product, quantity = 1, size = '') => {
    setItems(prev => {
      const key = `${product.id}-${size}`;
      const existing = prev.find(i => `${i.product_id}-${i.size}` === key);
      if (existing) {
        return prev.map(i =>
          `${i.product_id}-${i.size}` === key
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, {
        product_id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
        size,
      }];
    });
    setIsOpen(true);
  };

  const removeItem = (productId, size) => {
    setItems(prev => prev.filter(i => !(i.product_id === productId && i.size === size)));
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) return removeItem(productId, size);
    setItems(prev =>
      prev.map(i =>
        i.product_id === productId && i.size === size
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQuantity, clearCart,
      totalItems, subtotal, isOpen, setIsOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);