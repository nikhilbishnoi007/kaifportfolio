import React, { useState } from 'react'
import { motion } from 'framer-motion'

type ContactFormValues = {
  name: string
  email: string
  message: string
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onChange = (key: keyof ContactFormValues, next: string) => {
    setValues(v => ({ ...v, [key]: next }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!values.name.trim()) return setError('Please enter your name.')
    if (!values.email.trim() || !values.email.includes('@')) return setError('Please enter a valid email.')
    if (values.message.trim().length < 10) return setError('Message should be at least 10 characters.')

    setStatus('sending')
    // Placeholder: no backend required for UI demo.
    await new Promise(r => setTimeout(r, 900))
    setStatus('sent')
    setValues({ name: '', email: '', message: '' })
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-7"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-100/90" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={e => onChange('name', e.target.value)}
          className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 outline-none placeholder:text-slate-100/40 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/30"
          placeholder="Your name"
          autoComplete="name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-100/90" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          value={values.email}
          onChange={e => onChange('email', e.target.value)}
          className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 outline-none placeholder:text-slate-100/40 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/30"
          placeholder="you@studio.com"
          autoComplete="email"
          inputMode="email"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-slate-100/90" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={e => onChange('message', e.target.value)}
          className="min-h-32 resize-y rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-100/40 focus:border-violet-400/50 focus:ring-2 focus:ring-violet-400/30"
          placeholder="Tell me about your project, timeline, and what you need."
        />
      </div>

      {error ? <p className="text-sm font-semibold text-amber-200/90">{error}</p> : null}
      {status === 'sent' ? (
        <p className="text-sm font-semibold text-emerald-200/90">Message sent. I’ll get back to you soon.</p>
      ) : null}

      <div className="pt-2">
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          whileTap={{ scale: 0.98 }}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 px-5 py-3 text-sm font-semibold text-black shadow-glow transition-transform hover:scale-[1.02] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : 'Send message'}
        </motion.button>
      </div>
    </motion.form>
  )
}

