import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { AnimatePresence, motion } from 'framer-motion';

const categories = [
  { label: 'All', value: '' },
  { label: 'Rings', value: 'rings' },
  { label: 'Necklaces', value: 'necklaces' },
  { label: 'Earrings', value: 'earrings' },
  { label: 'Bracelets', value: 'bracelets' },
];

const materials = [
  { label: 'Gold', value: 'gold' },
  { label: 'Silver', value: 'silver' },
  { label: 'Rose Gold', value: 'rose_gold' },
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price ↑', value: 'price_asc' },
  { label: 'Price ↓', value: 'price_desc' },
];

function MobileDropdown({ label, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] border border-border px-3 py-2 whitespace-nowrap hover:border-foreground/40 transition-colors"
      >
        {label}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 mt-1 bg-background border border-border shadow-md z-20 min-w-[160px] p-4"
            >
              {children}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopFilters({ filters, setFilters }) {
  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  const toggleMaterial = (mat) => {
    setFilters(prev => {
      const current = prev.material || [];
      return {
        ...prev,
        material: current.includes(mat) ? current.filter(m => m !== mat) : [...current, mat]
      };
    });
  };

  const sidebarContent = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-medium">Category</h4>
        <div className="space-y-2.5">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => updateFilter('category', cat.value)}
              className={`block text-sm transition-colors ${
                filters.category === cat.value ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-medium">Price Range</h4>
        <Slider
          value={[filters.maxPrice || 500]}
          onValueChange={([val]) => updateFilter('maxPrice', val)}
          min={0} max={500} step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>$0</span>
          <span>${filters.maxPrice || 500}</span>
        </div>
      </div>

      {/* Material */}
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-medium">Material</h4>
        <div className="space-y-2.5">
          {materials.map(mat => (
            <label key={mat.value} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-colors ${
                (filters.material || []).includes(mat.value) ? 'bg-foreground border-foreground' : 'border-border group-hover:border-foreground/40'
              }`}>
                {(filters.material || []).includes(mat.value) && (
                  <svg className="w-2.5 h-2.5 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{mat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-medium">Sort By</h4>
        <div className="space-y-2.5">
          {sortOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => updateFilter('sort', opt.value)}
              className={`block text-sm transition-colors ${
                filters.sort === opt.value ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-60 flex-shrink-0">
        <div className="sticky top-28">{sidebarContent}</div>
      </div>

      {/* Mobile horizontal bar */}
      <div className="lg:hidden flex items-center gap-2 flex-wrap mb-6">
        {/* Category */}
        <MobileDropdown label={filters.category ? filters.category : 'Category'}>
          <div className="space-y-2">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => updateFilter('category', cat.value)}
                className={`block w-full text-left text-sm py-1 transition-colors ${
                  filters.category === cat.value ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </MobileDropdown>

        {/* Price */}
        <MobileDropdown label={`Up to $${filters.maxPrice || 500}`}>
          <div className="w-44">
            <Slider
              value={[filters.maxPrice || 500]}
              onValueChange={([val]) => updateFilter('maxPrice', val)}
              min={0} max={500} step={10}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>$0</span><span>${filters.maxPrice || 500}</span>
            </div>
          </div>
        </MobileDropdown>

        {/* Material */}
        <MobileDropdown label="Material">
          <div className="space-y-2">
            {materials.map(mat => (
              <label key={mat.value} className="flex items-center gap-2 cursor-pointer">
                <div className={`w-3.5 h-3.5 border rounded-sm flex items-center justify-center transition-colors ${
                  (filters.material || []).includes(mat.value) ? 'bg-foreground border-foreground' : 'border-border'
                }`}>
                  {(filters.material || []).includes(mat.value) && (
                    <svg className="w-2 h-2 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span
                  className="text-sm"
                  onClick={() => toggleMaterial(mat.value)}
                >
                  {mat.label}
                </span>
              </label>
            ))}
          </div>
        </MobileDropdown>

        {/* Sort */}
        <MobileDropdown label={sortOptions.find(s => s.value === filters.sort)?.label || 'Sort'}>
          <div className="space-y-2">
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => updateFilter('sort', opt.value)}
                className={`block w-full text-left text-sm py-1 transition-colors ${
                  filters.sort === opt.value ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </MobileDropdown>
      </div>
    </>
  );
}