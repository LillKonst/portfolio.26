import Image from "next/image";

export default function Hero() {
    return (
      <div className="relative w-full h-screen m-5">

         <div className="absolute bg-blueish"
          style={{ width: "65%", height: "30%", top: "3%", left: "0" }} 
        />

         {/* <div className="absolute rounded-full bg-greenish" 
          style={{ width: "20%", aspectRatio: "1", top: "-5%", left: "35%" }} 
        /> */}

        <div className="absolute rounded-full bg-greenish"
          style={{ width: "20%", aspectRatio: "1", top: "0%", right: "10%" }} 
        />

  {/* Rosa rektangel - midten ned */}
  <div className="absolute bg-orangeish top-[45%] xxxs:top-[60%] xxs:top-[75%]"
    style={{ width: "60%", height: "15%", left: "5%" }} 
  />

  {/* Innhold oppå */}
  <div className="relative z-10 flex items-end justify-between h-auto">
    <div className="z-10 absolute top-30 left-5">
      <h1 className="text-2xl xxxs:text-4xl xxs:text-5xl md:text-4xl lg:text-6xl xl:text-8xl xxl:text-8xl underline-custom tracking-widest">LILL KONST</h1>
      <h2 className="font-(family-name:var(--font-montserrat)) pt-4 text-sm xxxs:text-md xxs:text-xl">Frontend Devolper and webdesigner</h2>
    </div>
    
  </div>
<div className="z-10 absolute" style={{ width: "60%", top: "30%", right: "10%" }}>
       <Image src="/portrait.jpg" alt="Lill Konst" width={300} height={400} className="object-cover rounded w-full h-auto" />
      </div>
      </div>

    //   <div className="relative w-full h-screen bg-white overflow-hidden">
    //     {/* <Image 
    //     src="/bg-shapes.svg"
    //     alt="background shapes"
    //     fill
    //     style={{ objectFit: "fill" }}
    //     className="w-full h-screen absolute inset-0 p-5"
    //   /> */}

    //     <Image 
    //     src="/main-img3.svg"
    //     alt="background shapes"
    //     fill
    //     style={{ objectFit: "fill" }}
    //     className="w-full h-auto absolute inset-0 p-5"
    //   /> 


    //  <div className="relative z-10 flex flex-row items-center justify-between h-full px-20">
    //   <div className="z-10 absolute top-60 left-50">
    //     <h1 className="text-xl md:text-4xl lg:text-6xl xl:text-8xl xxl:text-8xl underline-custom tracking-widest">LILL KONST</h1>
    //     <h2 className="font-(family-name:var(--font-montserrat)) pt-4 text-2xl">Frontend Devolper and webdesigner</h2>
    //   </div>
    //   {/* <div className="z-10 absolute bottom-0 right-60">
    //     <Image src="/portrait.jpg" alt="Lill Konst" width={300} height={400} className="object-cover rounded" />
    //   </div> */}
    // </div> 
    
    // </div>
    )
}