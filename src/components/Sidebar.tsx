import { NavLink, useLocation } from "react-router-dom"
import FileItem from "./FileItem"
import packageJson from "../../package.json"
import Logo from "../assets/img/pompompurin--black-white.svg"
import React from "react"
import { GlassLens } from "@/components/liquid-glass"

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

export default function Sidebar() {
    const { pathname } = useLocation()
    const current = items.find((item) => pathname === `/${item}`) ?? null
    const online = window.location.hostname === "rio282.github.io"

    return (
        // A plain panel: the glass lives on the controls inside it.
        <aside className="flex w-72 shrink-0 flex-col overflow-hidden rounded-3xl border border-border/80 bg-secondary/80">
            <NavLink
                to="/"
                className={({ isActive }) => `
                    relative m-2 block rounded-2xl p-4 transition-colors
                    ${
                        isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-secondary-foreground hover:bg-hover/60"
                    }
                `}
            >
                <div className="mb-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Filesystem
                </div>

                <h1 className="text-lg font-semibold text-secondary-foreground">
                    ~/rio282/
                </h1>

                <img
                    src={Logo}
                    alt="logo"
                    className="absolute bottom-0 right-3 h-14 w-14 object-contain"
                />
            </NavLink>

            <div className="mx-4 border-t border-border" />

            {/* The selection travels between folders as a liquid glass lens. */}
            <nav
                role="tablist"
                aria-orientation="vertical"
                aria-label="Sections"
                data-glass-host=""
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
    )
}
