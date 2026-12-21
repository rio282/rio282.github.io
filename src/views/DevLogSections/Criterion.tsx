import type { ReactNode } from "react"

export function Criterion({
    code,
    description,
    children,
}: {
    code: string
    description: string
    children: ReactNode
}) {
    return (
        <span className="group relative inline-block cursor-help">
            <span
                tabIndex={0}
                aria-describedby={`criterion-${code}`}
                className="underline decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
                {children}
            </span>
            <span
                id={`criterion-${code}`}
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-64 -translate-x-1/2 rounded-md bg-foreground px-3 py-2 text-xs font-normal leading-5 text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
                <span className="font-semibold">{code}</span>: {description}
            </span>
        </span>
    )
}
