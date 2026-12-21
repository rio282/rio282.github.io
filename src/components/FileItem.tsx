import { Folder } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"

type Props = {
    label: string
}

// One option of the sidebar's glass lens (see Sidebar). The lens finds options by
// role="tab" and travels between their `data-glass-highlight` pills.
export default function FileItem({ label }: Props) {
    const { pathname } = useLocation()

    return (
        <NavLink
            to={`/${label}`}
            role="tab"
            aria-selected={pathname === `/${label}`}
            className={({ isActive }) => `
                relative flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2
                text-left text-secondary-foreground outline-none select-none
                focus-visible:ring-2 focus-visible:ring-accent
                ${isActive ? "" : "hover:bg-hover/50"}
            `}
        >
            {({ isActive }) => (
                <>
                    {isActive && (
                        <span
                            aria-hidden
                            data-glass-highlight=""
                            className="absolute inset-0 rounded-xl bg-primary [[data-glass-moving]_&]:opacity-0"
                        />
                    )}

                    <Folder size={16} className="relative z-20" />

                    <span className="relative z-20 text-sm">{label}/</span>
                </>
            )}
        </NavLink>
    )
}
