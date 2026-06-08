import Image from "next/image";

export default function Hero() {
    return (
      <div className="relative w-full h-screen bg-white overflow-hidden">
        {/* <Image 
        src="/bg-shapes.svg"
        alt="background shapes"
        fill
        style={{ objectFit: "fill" }}
        className="w-full h-screen absolute inset-0 p-5"
      /> */}

        <Image 
        src="/main-img3.svg"
        alt="background shapes"
        fill
        style={{ objectFit: "fill" }}
        className="w-full h-auto absolute inset-0 p-5"
      /> 


     <div className="relative z-10 flex flex-row items-center justify-between h-full px-20">
      <div className="z-10 absolute top-60 left-50">
        <h1 className="text-xl md:text-4xl lg:text-6xl xl:text-8xl xxl:text-8xl underline-custom tracking-widest">LILL KONST</h1>
        <h2 className="font-(family-name:var(--font-montserrat)) pt-4 text-2xl">Frontend Devolper and webdesigner</h2>
      </div>
      {/* <div className="z-10 absolute bottom-0 right-60">
        <Image src="/portrait.jpg" alt="Lill Konst" width={300} height={400} className="object-cover rounded" />
      </div> */}
    </div> 
    
    </div>
    )
}