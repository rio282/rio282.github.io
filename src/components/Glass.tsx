import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { FolderGit2, type LucideIcon } from "lucide-react"
import {
    GlassButton,
    GlassCard,
    type GlassButtonProps,
    type GlassCardProps,
    type GlassOptics,
} from "@/components/liquid-glass"

/*
 * Thin wrappers around the liquid-glass kit (src/components/liquid-glass, kept
 * verbatim) that tint the glass with the site's cream/brown palette.
 */

/** Cream tint over the frosted glass: --color-background. */
const PAPER_OPTICS: GlassOptics = {
    tintColor: "#fff8df",
    borderColor: "#d9c8a0",
    borderAlpha: 0.55,
}

/** Frosted glass card tinted with the palette. Children keep the brown foreground. */
export function PaperCard({
    children,
    className = "",
    tint = 0.62,
    ...rest
}: GlassCardProps) {
    return (
        <GlassCard
            tint={tint}
            optics={PAPER_OPTICS}
            className={className}
            {...rest}
        >
            {/* The card's fallback sets its own text colour; reset it to the palette. */}
            <div className="contents text-foreground">{children}</div>
        </GlassCard>
    )
}

/** Clear glass button whose label keeps the palette's brown. */
export function PaperButton({ children, ...rest }: GlassButtonProps) {
    return (
        <GlassButton {...rest}>
            <span className="text-foreground">{children}</span>
        </GlassButton>
    )
}

/** Shared header + entrance animation used by every view. */
export function Page({
    path,
    title,
    icon: Icon = FolderGit2,
    width = "max-w-7xl",
    children,
}: {
    path: string
    title?: string
    icon?: LucideIcon
    width?: string
    children: ReactNode
}) {
    return (
        <div className={`mx-auto ${width} px-6 py-8 md:px-10 md:py-10`}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon size={16} />
                    <span>{path}</span>
                </div>

                {title && (
                    <h1 className="mb-8 text-5xl font-bold tracking-tight text-foreground">
                        {title}
                    </h1>
                )}

                {children}
            </motion.div>
        </div>
    )
}
