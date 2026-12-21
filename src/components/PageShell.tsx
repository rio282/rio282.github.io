import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { FolderGit2, type LucideIcon } from "lucide-react"

type PageShellProps = {
    path: string
    title?: string
    icon?: LucideIcon
    /** Controls shown on the right of the title row. */
    actions?: ReactNode
    width?: "4xl" | "6xl" | "7xl"
    children: ReactNode
}

export default function PageShell({
    path,
    title,
    icon: Icon = FolderGit2,
    actions,
    width = "7xl",
    children,
}: PageShellProps) {
    return (
        <div
            className={`mx-auto px-4 py-6 sm:px-6 md:p-10 ${{ "4xl": "max-w-4xl", "6xl": "max-w-6xl", "7xl": "max-w-7xl" }[width]}`}
        >
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="mb-3 flex items-center gap-2 font-mono text-sm text-muted-foreground">
                    <Icon size={16} />
                    <span>{path}</span>
                </div>

                {title && (
                    <div className="mb-6 flex flex-wrap md:mb-8 items-end justify-between gap-4">
                        <h1 className="text-4xl font-bold md:text-5xl tracking-tight text-foreground">
                            {title}
                        </h1>

                        {actions && (
                            <div className="flex items-center gap-2">
                                {actions}
                            </div>
                        )}
                    </div>
                )}

                {children}
            </motion.div>
        </div>
    )
}
