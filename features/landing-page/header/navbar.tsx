import { Magnetic } from "@/components/personal-ui/common/magnetic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
// Jules portfolio//

// import Link from "next/link";
// export function Navbar() {
//     return (
//         <nav className="sticky mb-(--gap-section) top-0 pt-(--gap-section) z-30">
//             <div className="min-h-(--other-nav-height) h-(--other-nav-height) px-(--fluid-padding) flex items-center w-full">
//                 <div className="max-w-340 mx-auto w-full h-full bg-white px-8 rounded-[2rem] flex items-center justify-between border">
//                     <Link href="/">
//                         <h1 className="text-xl font-bold font-heading hover:text-primary transition-all duration-300 cursor-pointer">ginger . rocks</h1>
//                     </Link>
//                     <div>
//                         <h2>Menu</h2>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     )
// }

export function Navbar() {
    return (
        <div className="pt-6 fixed inset-0 z-50">
            <div className="max-w-[1540px] w-full  mx-auto  relative flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold font-heading hover:text-primary transition-all duration-300 cursor-pointer">ginger . rocks</h1>
                </div>
                <div className="flex items-center gap-5">
                    <ul className="flex items-center gap-4 text-lg">
                        <li className="group flex  items-center gap-2 relative">
                            <Link href="/">Home</Link>
                            <span className="block size-0 bg-primary rounded-full group-hover:size-1.5 transition-all duration-300 absolute -bottom-1 left-[50%] translate-x-[-50%]"/>
                        </li>
                        <li className="group flex flex-col items-center gap-2 relative">
                            <Link href="/about">About</Link>
                            <span className="block size-0 bg-primary rounded-full group-hover:size-1.5 transition-all duration-300 absolute -bottom-1 left-[50%] translate-x-[-50%]"/>
                        </li>
                        <li className="group flex flex-col items-center gap-2 relative">
                            <Link href="/about">Works</Link>
                            <span className="block size-0 bg-primary rounded-full group-hover:size-1.5 transition-all duration-300 absolute -bottom-1 left-[50%] translate-x-[-50%]"/>
                        </li>
                    </ul>
                    <AnimateButton>Contact me</AnimateButton>
                </div>
                    {/* <Menu /> */}

            </div>
        </div>
    )
}

export function Menu() {
    return (
        <Magnetic>
            <div className="size-15 bg-primary rounded-full flex flex-col gap-2 items-center justify-center">
                <span className="bg-white h-0.5 w-7 block"/>
                <span className="bg-white h-0.5 w-7 block"/>
                <span className="bg-white h-0.5 w-7 block"/>
            </div>
        </Magnetic>
    )
}

export function AnimateButton({ children }: { children: React.ReactNode }) {
    return (
        <Magnetic>
        <Button size={"lg"} className="bg-transparent hover:bg-transparent text-primary group relative">
            <div className="overflow-hidden h-[1.2rem] bg-primary text-white p-4 rounded-full flex items-center justify-center">
                <p className="text-[.9rem]  font-heading">Contact me</p>
            </div>
            <span className="absolute top-0 -right-5 size-8 text-white bg-primary rounded-full flex items-center justify-center -rotate-40 group-hover:rotate-0 transition-all duration-300"><ArrowRightIcon className="size-5"/></span>
        </Button>
        </Magnetic>
    )
}
