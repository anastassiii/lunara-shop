import React, { useState, useEffect } from 'react';
import { Loader2, Check } from 'lucide-react';

export default function AccountProfile({ user, onUpdate }) {
  const [form, setForm] = useState({
    full_name: '',
    email: ''
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);


  useEffect(() => {
    if (user) {
      setForm({
        full_name: user.full_name || '',
        email: user.email || ''
      });
    }
  }, [user]);


  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {

      // TODO: подключить backend update profile

      const updated = {
        ...user,
        full_name: form.full_name
      };

      onUpdate(updated);

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 2500);


    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="max-w-md">

      <form
        onSubmit={handleSave}
        className="space-y-6"
      >

        <div>

          <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
            Full Name
          </label>


          <input
            type="text"
            value={form.full_name}
            onChange={(e) =>
              setForm(f => ({
                ...f,
                full_name: e.target.value
              }))
            }
            className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            placeholder="Your name"
          />

        </div>


        <div>

          <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground block mb-2">
            Email
          </label>


          <input
            type="email"
            value={form.email}
            disabled
            className="w-full border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground cursor-not-allowed"
          />


          <p className="text-xs text-muted-foreground mt-1.5">
            Email cannot be changed.
          </p>

        </div>



        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-foreground text-background px-8 py-3 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-60"
        >

          {saving ? (

            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Saving...
            </>

          ) : saved ? (

            <>
              <Check className="w-3.5 h-3.5" />
              Saved
            </>

          ) : (

            'Save Changes'

          )}

        </button>


      </form>

    </div>
  );
}