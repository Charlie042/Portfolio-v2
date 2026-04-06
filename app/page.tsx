import { MoveableCursor } from "@/components/personal-ui/moveable-cursor";
import { Hero } from "@/features/landing-page";
import { About } from "@/features/landing-page/about/about";
export default function Home() {
  return (
    <div className="">
      <Hero/>
      <About/>
      <section className="h-svh"></section>
      {/* <MoveableCursor/> */}
    </div>
  );
}
