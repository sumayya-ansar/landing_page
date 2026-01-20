'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { assets } from '../assets/assets'


export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-4 md:px-8 py-4">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-36 h-20 relative">
            <Image src={assets.logo} alt="logo" fill style={{ objectFit: 'contain' }} priority />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12 text-xl font-extrabold text-[var(--accent)]">
          <Link className="hover:text-white" href="/">Home</Link>
          <Link className="hover:text-white" href="/explore">Explore</Link>
          <Link className="hover:text-white" href="/about">About</Link>
          <Link href="/contact" className="rounded-full px-5 py-2 bg-[var(--accent)] text-white">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(true)} className="p-2 rounded font-bold bg-amber-500/15 text-pink-800">
            Menu
          </button>
        </div>
      </nav>

      {/* OVERLAY (when menu open) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* MOBILE SLIDE-IN MENU */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-white z-50 p-6 flex flex-col 
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Close Button */}
        <button 
          onClick={() => setOpen(false)}
          className="mb-6 text-xl font-bold text-[var(--accent)]"
        >
          ✕ Close
        </button>

        {/* Nav Links */}
        <div className="flex flex-col gap-6 text-lg font-semibold text-[var(--accent)]">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/explore" onClick={() => setOpen(false)}>Explore</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full px-5 py-2 bg-[var(--accent)] text-white w-fit"
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  )
}
