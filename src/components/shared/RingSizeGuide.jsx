import React, { useState } from 'react';
import { Ruler, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SIZES = [
  { us: '4',   eu: '46.5', diameter: '14.8', circumference: '46.5' },
  { us: '4.5', eu: '48',   diameter: '15.3', circumference: '48.0' },
  { us: '5',   eu: '49',   diameter: '15.7', circumference: '49.3' },
  { us: '5.5', eu: '50.5', diameter: '16.1', circumference: '50.6' },
  { us: '6',   eu: '51.5', diameter: '16.5', circumference: '51.9' },
  { us: '6.5', eu: '53',   diameter: '16.9', circumference: '53.1' },
  { us: '7',   eu: '54',   diameter: '17.3', circumference: '54.4' },
  { us: '7.5', eu: '55',   diameter: '17.7', circumference: '55.7' },
  { us: '8',   eu: '57',   diameter: '18.2', circumference: '57.0' },
  { us: '8.5', eu: '58',   diameter: '18.6', circumference: '58.3' },
  { us: '9',   eu: '59',   diameter: '19.0', circumference: '59.5' },
  { us: '9.5', eu: '60.5', diameter: '19.4', circumference: '60.8' },
  { us: '10',  eu: '62',   diameter: '19.8', circumference: '62.1' },
];

export default function RingSizeGuide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
      >
        <Ruler className="w-3.5 h-3.5" />
        Ring Size Guide
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 border border-border p-5">
              <h4 className="font-display text-lg tracking-wide mb-1">Find Your Size</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Measure the inner circumference of a ring that fits, or wrap a thin strip of paper around your finger and measure the length in mm.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {['US / CA', 'EU / RU', 'Diameter (mm)', 'Circumference (mm)'].map(h => (
                        <th key={h} className="text-left py-2.5 pr-6 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-medium whitespace-nowrap last:pr-0">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZES.map((row, i) => (
                      <tr key={row.us} className={`border-b border-border/40 hover:bg-muted/40 transition-colors ${i % 2 === 1 ? 'bg-muted/20' : ''}`}>
                        <td className="py-2 pr-6 font-medium">{row.us}</td>
                        <td className="py-2 pr-6 text-muted-foreground">{row.eu}</td>
                        <td className="py-2 pr-6 text-muted-foreground">{row.diameter}</td>
                        <td className="py-2 text-muted-foreground">{row.circumference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                <span className="text-foreground font-medium">Tip:</span> Between sizes? Order the larger size.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}