import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { User, Package, LogOut } from 'lucide-react';

import FadeIn from '@/components/shared/FadeIn';
import AccountProfile from '@/components/account/AccountProfile';
import AccountOrders from '@/components/account/AccountOrders';
import { useAuth } from '@/lib/AuthContext';


const tabs = [
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'profile', label: 'Profile', icon: User },
];


export default function Account() {

  const [activeTab, setActiveTab] = useState('orders');

  const {
    user,
    logout
  } = useAuth();



  const { data: orders = [] } = useQuery({

    queryKey: ['my-orders', user?.id],

    queryFn: async () => {

      // TODO: подключить backend orders

      return [];

    },

    enabled: !!user?.email,

  });



  const handleLogout = () => {

    logout();

  };



  return (

    <div className="pt-24 lg:pt-32 pb-20 min-h-screen">


      <div className="max-w-5xl mx-auto px-6 lg:px-10">


        <FadeIn>

          <div className="flex items-end justify-between mb-10 lg:mb-14">


            <div>

              <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-2">
                My Account
              </span>


              <h1 className="font-display text-3xl md:text-4xl tracking-wide">

                {user?.full_name || 'Welcome'}

              </h1>



              {user?.email && (

                <p className="text-muted-foreground text-sm mt-1">

                  {user.email}

                </p>

              )}

            </div>



            <button

              onClick={handleLogout}

              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"

            >

              <LogOut className="w-4 h-4"/>

              <span className="hidden sm:inline">
                Log out
              </span>

            </button>


          </div>

        </FadeIn>




        <FadeIn delay={0.1}>


          <div className="flex gap-8 border-b border-border mb-10">


            {tabs.map(tab => {


              const Icon = tab.icon;


              return (

                <button

                  key={tab.id}

                  onClick={() => setActiveTab(tab.id)}

                  className={`flex items-center gap-2 pb-3 text-[11px] uppercase tracking-[0.15em] transition-all border-b-2 -mb-px ${
                    activeTab === tab.id
                      ? 'border-foreground text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}

                >

                  <Icon className="w-3.5 h-3.5"/>

                  {tab.label}

                </button>

              );

            })}


          </div>


        </FadeIn>




        <FadeIn delay={0.15}>


          {activeTab === 'orders' && (

            <AccountOrders orders={orders}/>

          )}



          {activeTab === 'profile' && (

            <AccountProfile
              user={user}
              onUpdate={() => {}}
            />

          )}



        </FadeIn>



      </div>


    </div>

  );
}