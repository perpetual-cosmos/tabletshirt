'use client'

import React, { useState } from 'react'
import { X, Check, ShieldCheck, Truck, Sparkles, Package } from 'lucide-react'
import confetti from 'canvas-confetti'

interface ReservationModalProps {
  isOpen: boolean
  onClose: () => void
}

const PACK_OPTIONS = [
  { id: 'single', name: 'Single Pack', qty: 1, price: 48, badge: 'Popular' },
  { id: 'trio', name: 'Travel 3-Pack', qty: 3, price: 128, badge: 'Save $16', tag: 'BEST VALUE' },
  { id: 'explorer', name: 'Explorer 5-Pack', qty: 5, price: 198, badge: 'Save $42' },
]

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [selectedPack, setSelectedPack] = useState(PACK_OPTIONS[0])
  const [selectedSize, setSelectedSize] = useState('L')
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#111111', '#2B6CB0', '#D69E2E'],
        })
      } catch (err) {
        // Fallback
      }
    }, 800)
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setEmail('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-neutral-200 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-neutral-100 hover:bg-black hover:text-white transition-colors text-neutral-600"
        >
          <X size={18} />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 font-bold block mb-1">
                LIMITED BATCH PRE-ORDER
              </span>
              <h3 className="text-2xl font-bold font-display text-black">
                Book TABLETTSHIRT™ in Advance
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Reserve your compressed t-shirt from the upcoming priority production batch.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-700 font-semibold mb-3">
                  1. Select Pack Option
                </label>
                <div className="space-y-2.5">
                  {PACK_OPTIONS.map((pack) => (
                    <div
                      key={pack.id}
                      onClick={() => setSelectedPack(pack)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 flex items-center justify-between ${
                        selectedPack.id === pack.id
                          ? 'border-black bg-neutral-50 shadow-sm'
                          : 'border-neutral-200 hover:border-neutral-400 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                            selectedPack.id === pack.id
                              ? 'border-black bg-black text-white'
                              : 'border-neutral-300'
                          }`}
                        >
                          {selectedPack.id === pack.id && <Check size={12} />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-black font-display">
                              {pack.name}
                            </span>
                            {pack.tag && (
                              <span className="text-[9px] font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full uppercase">
                                {pack.tag}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-neutral-500">
                            {pack.qty} x Compressed Tablet
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold font-mono text-black">
                          ${pack.price}
                        </span>
                        <span className="block text-[10px] font-mono text-emerald-600 font-medium">
                          {pack.badge}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-700 font-semibold mb-3">
                  2. Select Size
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                        selectedSize === size
                          ? 'bg-black text-white border-black shadow-md'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-700 font-semibold mb-2">
                  3. Contact Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your.email@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black font-sans transition-all"
                />
              </div>

              <div className="p-4 rounded-xl bg-neutral-100/80 flex items-center justify-between text-xs font-mono text-neutral-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-600" />
                  <span>No payment due today</span>
                </div>
                <div className="text-right">
                  <span className="text-neutral-400">Total: </span>
                  <span className="font-bold text-black">${selectedPack.price} USD</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full bg-black text-white font-display font-bold uppercase tracking-wider text-sm hover:bg-neutral-800 transition-all duration-300 shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Confirm Reservation</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2 animate-bounce">
              <Check size={32} />
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-600 font-bold block">
              RESERVATION CONFIRMED
            </span>
            <h3 className="text-2xl font-bold font-display text-black">
              You’re on the Priority List
            </h3>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto leading-relaxed">
              We have reserved your <span className="font-bold">{selectedPack.name}</span> (Size {selectedSize}). Confirmation sent to <span className="underline font-mono">{email}</span>.
            </p>
            <div className="p-4 rounded-xl bg-neutral-50 text-left text-xs space-y-2 border border-neutral-200">
              <div className="flex items-center gap-2 text-neutral-700">
                <Package size={14} className="text-neutral-500" />
                <span>Estimated Batch Dispatch: <strong className="font-mono text-black">Q4 2026</strong></span>
              </div>
              <div className="flex items-center gap-2 text-neutral-700">
                <Truck size={14} className="text-neutral-500" />
                <span>Free Express Shipping included</span>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="mt-4 px-8 py-3 rounded-full bg-black text-white font-mono text-xs uppercase font-bold hover:bg-neutral-800 transition-all"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
