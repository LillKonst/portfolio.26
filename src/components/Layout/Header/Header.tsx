import Image from "next/image"

export default function Header () {
  return (
    <div className="flex justify-between w-full p-10">
       <Image 
              src="/logo-lill.svg"
              alt="logo for Lill Konst"
              width={120}
              height={60}
              className="w-fit"
            />
      <nav className="w-1/2">
        <ul className="flex gap-4 text-2xl justify-between font-(family-name:var(--font-playfair)) list-none">

        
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