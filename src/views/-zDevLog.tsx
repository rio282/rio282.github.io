import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowUp } from "lucide-react"
import { GlassButton } from "@/components/liquid-glass"
import PageShell from "../components/PageShell"
import { SprintFour } from "./DevLogSections/SprintFour"
import { SprintOne } from "./DevLogSections/SprintOne"
import { SprintThree } from "./DevLogSections/SprintThree"
import { SprintTwo } from "./DevLogSections/SprintTwo"

type Heading = {
    id: string
    text: string
    level: number
}

export default function DevLog() {
    const contentRef = useRef<HTMLElement>(null)
    const [headings, setHeadings] = useState<Heading[]>([])
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const scroller = document.getElementById("content")
        if (!scroller) return

        const onScroll = () => setScrolled(scroller.scrollTop > 600)
        onScroll()

        scroller.addEventListener("scroll", onScroll, { passive: true })
        return () => scroller.removeEventListener("scroll", onScroll)
    }, [])

    const navigate = useNavigate()
    const goToHeading = (id: string) => {
        navigate(`?section=${id}`)

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        })
    }

    useEffect(() => {
        const content = contentRef.current
        if (!content) return

        const updateTOC = () => {
            const elements = content.querySelectorAll("h2, h3")

            const usedIds = new Set<string>()
            const result: Heading[] = []

            elements.forEach((element) => {
                const text = element.textContent?.trim()
                if (!text) return

                let id = element.id

                if (!id) {
                    const slug = text
                        .toLowerCase()
                        .replace(/[^\w\s-]/g, "")
                        .trim()
                        .replace(/\s+/g, "-")

                    id = slug || "heading"
                    let suffix = 2

                    while (usedIds.has(id) || document.getElementById(id)) {
                        id = `${slug || "heading"}-${suffix++}`
                    }

                    element.id = id
                }

                usedIds.add(id)

                result.push({
                    id,
                    text,
                    level: Number(element.tagName.substring(1)),
                })
            })

            setHeadings(result)
        }

        updateTOC()

        const observer = new MutationObserver(updateTOC)

        observer.observe(content, {
            childList: true,
            subtree: true,
            characterData: true,
        })

        return () => observer.disconnect()
    }, [])

    return (
        <PageShell path="~/-zdevlog" title="DevLog" width="reading">
            {/* Automatically generated Table of Contents */}
            <nav className="mb-8 rounded-3xl border border-border bg-secondary/90 p-5 md:p-6">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                    Table of Contents
                </h2>

                <ol className="space-y-2 font-mono text-sm">
                    {headings.map((heading) => (
                        <li
                            key={heading.id}
                            className={heading.level === 3 ? "ml-6" : ""}
                        >
                            <a
                                className="text-muted-foreground transition-colors hover:cursor-pointer hover:text-foreground"
                                onClick={() => goToHeading(heading.id)}
                            >
                                {heading.level === 3 ? "↳ " : ""}
                                {heading.text}
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>

            {/* A solid "paper" panel: long text never sits on the patterned backdrop. */}
            <article
                ref={contentRef}
                className="devlog space-y-12 rounded-3xl border border-border bg-background/95 px-5 py-8 text-[1.0625rem] sm:px-8 md:px-12 md:py-12"
            >
                <SprintOne />

                <SprintTwo />

                <SprintThree />

                <SprintFour />
            </article>

            {scrolled && (
                <GlassButton
                    size="lg"
                    aria-label="Back to top"
                    icon={<ArrowUp />}
                    className="fixed right-8 bottom-8 z-40 w-12 !px-0"
                    onClick={() =>
                        document
                            .getElementById("content")
                            ?.scrollTo({ top: 0, behavior: "smooth" })
                    }
                />
            )}
        </PageShell>
    )
}
