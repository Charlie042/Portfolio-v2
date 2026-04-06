import Image from "next/image"
import { BsTwitterX, BsInstagram, BsLinkedin } from "react-icons/bs";

export function Hero() {
    return (
        // Jules portfolio//
        // <section className="h-[calc(100vh-var(--other-nav-height)-(var(--gap-section)*3))]">
        //     <div className="px-(--fluid-padding) h-full">
        //         <Container className="h-full">
        //         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 rounded-(--fluid-radius) bg-primary/10 h-full">
        //             <div>
        //                 ginger
        //             </div>
        //             <div>
        //                 gingerrr
        //             </div>
        //         </div>
        //         </Container>
        //     </div>
        // </section>


        <div className="pt-24 max-w-[1540px] w-full mx-auto h-screen relative">
            <div className="min-h-[80svh] w-full flex flex-col justify-center items-center relative">
                <div className="absolute z-20 left-0 top-1/2 -translate-y-1/2 h-full flex flex-col ">
                    <div className="mt-auto flex flex-col gap-4">
                    <BsInstagram className="text-primary-text hover:text-primary transition-all duration-300 cursor-pointer"/>
                    <BsTwitterX className="text-primary-text hover:text-primary transition-all duration-300 cursor-pointer"/>
                    <BsLinkedin className="text-primary-text hover:text-primary transition-all duration-300 cursor-pointer"/>
                    </div>
                </div>
                <div className="item absolute hidden font-cabinetGrotesk   -mt-10  lg:block -rotate-90 top-[40%] -right-[10.5%] transform -translate-y-1/2 writing-mode-vertical-rl text-orientation-mixed   tracking-wider pr-5">
                    <span className="text-primary-text font-semibold font-heading">Ginger-Eke Charles Chukwuma</span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-10">
                <div className="size-50 border rounded-full overflow-hidden ">
                <div className="size-60 bg-primary blur-2xl absolute -z-10 left-25 -top-10 rounded-full"></div>
                    <video src="/ginger.mp4" autoPlay loop muted width={1000} height={1000} className="object-cover object-top h-full w-full"/>
                </div>
                <div>
                    <h1 className="text-[1.6rem] font-heading text-center">Hi, I&apos;m <span className="font-semibold text-primary font-heading">Ginger</span></h1>
                    <p className="text-5xl font-medium text-center text-primary-text">
                        Full Stack Developer  & <br/> Designer Engineer
                    </p>
                </div>
                </div>
                <div>
                    
                </div>
                
            </div>
        </div>
    )
}