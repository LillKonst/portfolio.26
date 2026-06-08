"use client"

import Image from "next/image"
import { useState } from "react"

export default function Header () {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex justify-between items-center w-full p-3 sm:p-10 pb-0">
       <Image 
              src="/logo-lill.svg"
              alt="logo for Lill Konst"
              width={150}
              height={80}
              className=""
            />
      <nav className="w-1/2">
      <button
      className="lg:hidden text-xl font-(family-name:var(--font-playfair)) w-full text-right"
          onClick={() => setMenuOpen(!menuOpen)}
      > 
        MENU 
      </button>

        <ul className={`
          font-(family-name:var(--font-playfair)) list-none text-xl
          lg:flex lg:justify-between lg:flex-row
          ${menuOpen ? "absolute right-0 top-10 flex flex-col gap-6 bg-white/50 p-6 z-50" : "hidden lg:flex"}
        `}>

        
        <li className="">
          ARCHIVE
        </li>
        <li>
          ABOUT
        </li>
        <li>
          RESUME
        </li>
        <li>
          CONTACT
        </li>
        </ul>
      </nav>
    </div>
  )
}