'use client'

import React, { useState } from 'react'
import { X, Heart, Send, CheckCircle2 } from 'lucide-react'

interface InterestDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function InterestDrawer({ isOpen, onClose }: InterestDrawerProps) {
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setEmail('')
    setFeedback('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white h-full p-8 shadow-2xl border-l border-neutral-200 flex flex-col justify-between overflow-y-auto">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                <Heart size={16} />
              </div>
              <span className="text-xs font-mono font-bold tracking-widest text-neutral-500 uppercase">
                EXPRESS INTEREST
              </span>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-neutral-100 transition-colors text-neutral-600"
            >
              <X size={18} />
            </button>
          </div>

          {!submitted ? (
            <div>
              <h3 className="text-2xl font-bold font-display text-black mb-3">
                Stay Updated on tablettshirt™
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                Be the first to receive updates on upcoming colorways, architectural collaboration releases, and early drop access codes.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-700 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-black font-sans transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-700 font-semibold mb-2">
                    What excites you most? (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Travel packaging, hydro-expansion tech, architectural prints..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-black font-sans transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-black text-white font-display font-bold uppercase tracking-wider text-xs hover:bg-neutral-800 transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  <span>Notify Me On Next Drop</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold font-display text-black">
                Interest Registered!
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed max-w-xs mx-auto">
                Thank you! We have added <span className="font-mono font-bold text-black">{email}</span> to our priority announcement list.
              </p>
              <button
                onClick={handleClose}
                className="mt-6 px-6 py-2.5 rounded-full border border-neutral-300 text-xs font-mono font-bold uppercase hover:bg-black hover:text-white transition-all"
              >
                Close Drawer
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-neutral-100 text-[10px] font-mono text-neutral-400 flex items-center justify-between">
          <span>tablettshirt™ APPAREL LABS</span>
          <span>PRIVACY GUARANTEED</span>
        </div>
      </div>
    </div>
  )
}
