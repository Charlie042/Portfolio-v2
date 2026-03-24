import { cn } from "@/lib/utils";
export function Container({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("max-w-340 mx-auto w-full", className)}>
            {children}
        </div>
    )
}