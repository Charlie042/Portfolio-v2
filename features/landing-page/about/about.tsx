"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { AnimateButton } from "../header/navbar"
import { ArrowDownIcon } from "lucide-react"

export function About() {
  const container = useRef(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  })

  const scaleY = useTransform(scrollYProgress, [0, 1], [1, 6])

  return (
    <motion.section
      ref={container}
      className="relative flex h-full w-full flex-col items-center justify-center gap-16 bg-primary"
    >
      <motion.div
        className="about_top_curve absolute -top-8 left-1/2 z-40 mb-14 h-8 w-full overflow-hidden lg:-top-2 lg:h-16 origin-bottom"
        style={{ x: "-50%", scaleY }}
      >
        <div className="absolute right-[-10%] h-[150%] w-[120%] rounded-[100%] bg-primary" />
      </motion.div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="text-xl lg:text-4xl xl:text-5xl">
          <p className="text-center text-4xl leading-12 font-base text-white">
            Hey, I&apos;m Ginger Charles Chukwuma, a Full Stack Developer and
            Designer Engineer, Experienced with building application that feel
            fast responsive scalable and feels like you are using a native app
          </p>
        </div>
        <div className="px-2 text-center text-lg text-white/80 lg:text-xl xl:text-2xl max-w-5xl mx-auto">
          <p>
            I specialize in building web and mobile applications and Ai driven
            products using React, Next.js, Tailwind CSS, TypeScript, Node.js,
            Figma and webflow
          </p>
        </div>
      </div>
        <div className="flex items-center justify-center">
          <AnimateButton
            className="cursor-pointer text-primary"
            backgroundColor="bg-secondary text-primary p-5"
            iconColor="text-primary bg-white size-10 -right-7 -top-1"
          >
            About me
          </AnimateButton>
        </div>
        <div className="w-full flex items-center justify-between max-w-5xl px-4 text-sm text-white">
          <div className="flex items-center gap-2">
          <ArrowDownIcon className="w-4 h-4" />
          <p>Scroll down</p>
          </div>
          <p>For more about me</p>
        </div>
    </motion.section>
  )
}
