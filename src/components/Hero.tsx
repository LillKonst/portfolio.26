import Image from "next/image";

export default function Hero() {
    return (
      <div className="relative w-full bg-white overflow-hidden" style={{ aspectRatio: "1177/651" }}>
        <Image 
        src="/bg-shapes.svg"
        alt="background shapes"
        fill
        className="w-full h-auto absolute inset-0 p-5"
      />
      


     <div className="relative z-10 flex flex-row items-center justify-between h-full px-20">
      <div className="z-10 top-40 left-20">
        <h1 className="text-6xl underline-custom tracking-widest">LILL KONST</h1>
        <h2 className="font-(family-name:var(--font-montserrat)) pt-4 text-2xl">Frontend Devolper and webdesigner</h2>
      </div>
      <div className="z-10 bottom-0 right-20">
        <Image src="/portrait.jpg" alt="Lill Konst" width={300} height={400} className="object-cover" />
      </div>
    </div> 
    
    </div>
    )
}