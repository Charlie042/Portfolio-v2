"use client";

import { useMotionValue, useSpring, motion } from "motion/react";
import { useEffect } from "react";

export function MoveableCursor() {
    const cursorSize = 15;
    const mouse = {
        x: useMotionValue(0),
        y: useMotionValue(0),
    }

    const smoothOptions = {damping: 20, stiffness: 100, mass: 0.5}

    const smoothMove = {
        x: useSpring(mouse.x, smoothOptions),
        y: useSpring(mouse.y, smoothOptions),
    }

    const manageMouseMove = (e: MouseEvent) => {
        const {clientX, clientY} = e;
        mouse.x.set(clientX - cursorSize / 2);
        mouse.y.set(clientY - cursorSize / 2);
    }

    const manageMouseLeave = () => {
        mouse.x.set(0);
        mouse.y.set(0);
    }

    useEffect(()=> {
        document.addEventListener("mousemove", manageMouseMove);
        document.addEventListener("mouseleave", manageMouseLeave);
        return () => {
            document.removeEventListener("mousemove", manageMouseMove);
            document.removeEventListener("mouseleave", manageMouseLeave);
        }
    })

    return (
        <div className="">
            <motion.div className="fixed bg-primary rounded-full size-9 blur-lg pointer-none:cursor-none" style={{left: smoothMove.x, top: smoothMove.y}}/>
        </div>
    )
}