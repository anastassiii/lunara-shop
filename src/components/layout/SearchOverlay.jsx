import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';


const getProducts = async () => {
  // TODO: потом заменить на backend API
  return [
    {
      id: 1,
      name: "Gold Ring",
      category: "rings",
      sku: "RG001",
      price: 120,
      image: "/images/ring.jpg",
    },
    {
      id: 2,
      name: "Diamond Necklace",
      category: "necklaces",
      sku: "NK001",
      price: 350,
      image: "/images/necklace.jpg",
    },
  ];
};



export default function SearchOverlay({ open, onClose }) {

  const [query, setQuery] = useState('');

  const inputRef = useRef(null);

  const navigate = useNavigate();



  const { data: products = [] } = useQuery({
    queryKey: ['products-search'],
    queryFn: getProducts,
    enabled: open,
  });



  useEffect(() => {

    if (open) {

      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      setQuery('');

    }

  }, [open]);



  useEffect(() => {

    const onKey = (e) => {

      if (e.key === 'Escape') {
        onClose();
      }

    };


    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);

  }, [onClose]);




  const results = query.trim().length > 1

    ? products
        .filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category?.toLowerCase().includes(query.toLowerCase()) ||
          p.sku?.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6)

    : [];




  const handleSelect = (id) => {

    navigate(`/product/${id}`);

    onClose();

  };




  return (

    <AnimatePresence>

      {open && (

        <>


          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[80]"

            onClick={onClose}

          />



          <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            exit={{ opacity: 0, y: -20 }}

            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1]
            }}

            className="fixed top-0 left-0 right-0 z-[90] bg-background border-b border-border shadow-lg"

          >


            <div className="max-w-2xl mx-auto px-6 py-5">


              <div className="flex items-center gap-4">


                <Search className="w-5 h-5 text-muted-foreground"/>



                <input

                  ref={inputRef}

                  type="text"

                  value={query}

                  onChange={e => setQuery(e.target.value)}

                  placeholder="Search jewelry by name, category, or SKU..."

                  className="flex-1 bg-transparent text-base focus:outline-none"

                />



                <button
                  onClick={onClose}
                  className="p-1 text-muted-foreground hover:text-foreground"
                >

                  <X className="w-5 h-5"/>

                </button>


              </div>




              {results.length > 0 && (

                <div className="mt-4 border-t border-border pt-4 space-y-1">


                  {results.map(p => (

                    <button

                      key={p.id}

                      onClick={() => handleSelect(p.id)}

                      className="w-full flex items-center gap-4 px-3 py-2.5 rounded-sm hover:bg-muted text-left"

                    >


                      <img

                        src={p.image}

                        alt={p.name}

                        className="w-10 h-10 object-cover rounded-sm"

                      />


                      <div className="flex-1">

                        <p className="text-sm font-medium">
                          {p.name}
                        </p>


                        <p className="text-xs text-muted-foreground">

                          {p.category}

                          {p.sku ? ` · ${p.sku}` : ''}

                        </p>


                      </div>


                      <span className="text-sm">
                        ${p.price}
                      </span>


                    </button>

                  ))}


                </div>

              )}




              {query.trim().length > 1 && results.length === 0 && (

                <div className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground text-center">

                  No results for "{query}"

                </div>

              )}



            </div>


          </motion.div>


        </>

      )}

    </AnimatePresence>

  );

}