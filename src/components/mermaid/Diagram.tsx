import { useEffect, useId, useRef } from "react"
import mermaid from "mermaid"

mermaid.initialize({
    startOnLoad: false,
    theme: "default",
    securityLevel: "strict",
})

interface MermaidDiagramProps {
    chart: string
}

export function Diagram({ chart }: MermaidDiagramProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const id = useId().replace(/:/g, "")

    useEffect(() => {
        let cancelled = false

        async function renderDiagram() {
            try {
                const { svg } = await mermaid.render(`mermaid-${id}`, chart)

                if (!cancelled && containerRef.current) {
                    containerRef.current.innerHTML = svg
                }
            } catch (error) {
                console.error("Mermaid rendering failed:", error)
            }
        }

        renderDiagram()

        return () => {
            cancelled = true
        }
    }, [chart, id])

    return (
        <div
            ref={containerRef}
            className="my-4 flex justify-center overflow-x-auto rounded-lg border border-border bg-background p-4 [&_svg]:max-w-full"
        />
    )
}
