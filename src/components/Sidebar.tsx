import { useEffect, useState, useSyncExternalStore } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import FileItem from "./FileItem"
import packageJson from "../../package.json"
import Logo from "../assets/img/pompompurin--black-white.svg"
import React from "react"
import { GlassButton, GlassLens } from "@/components/liquid-glass"

const views = import.meta.glob("../views/*", {
    eager: true,
})

const items = Object.keys(views)
    .map((path) =>
        path
            .split("/")
            .pop()
            ?.replace(/\.[^/.]+$/, "")
            .toLowerCase()
    )
    .filter((item) => item !== "terminal")
    .filter(Boolean)
    .reverse() as string[]

// Tailwind's `md` breakpoint: at and above it the sidebar is always shown.
const DESKTOP = "(min-width: 48rem)"

function useIsDesktop() {
    return useSyncExternalStore(
        (onChange) => {
            const query = window.matchMedia(DESKTOP)
            query.addEventListener("change", onChange)
            return () => query.removeEventListener("change", onChange)
        },
        () => window.matchMedia(DESKTOP).matches
    )
}

export default function Sidebar() {
    const { pathname } = useLocation()
    const current = items.find((item) => pathname === `/${item}`) ?? null
    const online = window.location.hostname === "rio282.github.io"

    const isDesktop = useIsDesktop()
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)
    // On phones the drawer is off screen while closed: keep it out of the tab order too.
    const hidden = !isDesktop && !open

    useEffect(() => {
        if (!open) return
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    return (
        <>
            {/* Phone top bar */}
            <header className="relative z-50 flex shrink-0 font-mono items-center gap-3 rounded-2xl border border-border/80 bg-secondary/85 py-2 pr-2 pl-4 md:hidden">
                <NavLink
                    to="/"
                    onClick={close}
                    className="flex min-w-0 flex-1 items-center gap-2"
                >
                    <img src={Logo} alt="" className="size-8 shrink-0" />
                    <span className="truncate text-sm font-semibold text-secondary-foreground">
                        ~/rio282/{current ?? ""}
                    </span>
                </NavLink>

                <GlassButton
                    material="tinted"
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    aria-expanded={open}
                    aria-controls="sidebar"
                    icon={open ? <X /> : <Menu />}
                    className="w-10 bg-primary !px-0 text-primary-foreground"
                    onClick={() => setOpen((value) => !value)}
                />
            </header>

            {/* Dims the page behind the open drawer (phones only). */}
            <div
                aria-hidden
                onClick={close}
                className={`fixed inset-0 z-40 bg-foreground/25 transition-opacity duration-300 md:hidden ${
                    open ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            />

            {/* A plain panel: the glass lives on the controls inside it. */}
            <aside
                id="sidebar"
                inert={hidden}
                className={`fixed inset-y-3 left-3 z-50 flex w-72 max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border font-mono border-border/80 bg-secondary/95 transition-transform duration-300 ease-out md:static md:z-auto md:max-w-none md:shrink-0 md:translate-x-0 md:bg-secondary/80 md:transition-none ${
                    open ? "translate-x-0" : "-translate-x-[calc(100%+1.5rem)]"
                }`}
            >
                <NavLink
                    to="/"
                    onClick={close}
                    className={({ isActive }) => `
                        relative m-2 block rounded-2xl p-4 transition-colors
                        ${
                            isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-secondary-foreground hover:bg-hover/60"
                        }
                    `}
                >
                    <div className="mb-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                        Filesystem
                    </div>

                    <h1 className="font-mono text-lg font-semibold text-secondary-foreground">
                        ~/rio282/
                    </h1>

                    <img
                        src={Logo}
                        alt="logo"
                        className="absolute right-3 bottom-0 h-14 w-14 object-contain"
                    />
                </NavLink>

                <div className="mx-4 border-t border-border" />

                {/* The selection travels between folders as a liquid glass lens.
                    Choosing a folder (a click, or releasing a dragged lens) closes the drawer. */}
                <nav
                    role="tablist"
                    aria-orientation="vertical"
                    aria-label="Sections"
                    data-glass-host=""
                    onClick={close}
                    className="relative isolate m-3 flex flex-col gap-1"
                >
                    <GlassLens value={current} orientation="vertical" />

                    {items.map((item) =>
                        item === "-zdevlog" ? (
                            <React.Fragment key={item}>
                                <hr className="my-2 border-border opacity-70" />
                                <FileItem label={item} />
                            </React.Fragment>
                        ) : (
                            <FileItem key={item} label={item} />
                        )
                    )}
                </nav>

                <div className="mt-auto border-t border-border p-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <span
                            className={`size-2 rounded-full ${
                                online ? "bg-primary" : "bg-border"
                            }`}
                        />
                        system status: {online ? "online" : "offline"}
                    </div>

                    <div className="mt-1">version: {packageJson.version}</div>
                </div>
            </aside>
        </>
    )
}
