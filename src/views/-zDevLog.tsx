import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { FolderGit2 } from "lucide-react"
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
        <main className="flex-1 overflow-auto bg-background">
            <div className="mx-auto max-w-6xl p-10">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                        <FolderGit2 size={16} />
                        <span>~/-zdevlog</span>
                    </div>

                    <h1 className="mb-8 text-5xl font-bold tracking-tight text-foreground">
                        DevLog
                    </h1>

                    {/* Automatically generated Table of Contents */}
                    <nav className="mb-12 rounded-lg border border-border p-5">
                        <h2 className="mb-4 text-lg font-semibold text-foreground">
                            Table of Contents
                        </h2>

                        <ol className="space-y-2">
                            {headings.map((heading) => (
                                <li
                                    key={heading.id}
                                    className={
                                        heading.level === 3 ? "ml-6" : ""
                                    }
                                >
                                    <a
                                        className="text-muted-foreground transition-colors hover:text-foreground hover:cursor-pointer"
                                        onClick={() => goToHeading(heading.id)}
                                    >
                                        {heading.level === 3 ? "↳ " : ""}
                                        {heading.text}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <article ref={contentRef} className="space-y-12">
                        <SprintOne />

                        <SprintTwo />

                        <SprintThree />

                        <SprintFour />
                    </article>
                </motion.div>
            </div>
        </main>
    )
}
