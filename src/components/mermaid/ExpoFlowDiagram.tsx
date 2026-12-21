const phases = [
    {
        title: "Start Conversation",
        type: "start",
    },
    {
        title: "Establish Baseline",
        subtitle: "~60 seconds",
        idea: "Establish a personal physiological reference before asking any questions.",
        type: "process",
    },
    {
        title: "Ask Three Provocative Questions",
        idea: "Introduce potentially sensitive topics to provoke different physiological responses.",
        type: "process",
    },
    {
        title: "Analyse Physiological Responses",
        idea: "Measure the physiological response to each question.",
        type: "analysis",
    },
    {
        title: "Compare Deviation from Baseline",
        idea: "Determine which question produces the greatest deviation from the established baseline.",
        type: "analysis",
    },
    {
        title: "Select Most Sensitive Topic",
        idea: "Select the topic associated with the greatest physiological deviation.",
        type: "analysis",
    },
    {
        title: "Challenge & Twist the User's Words",
        idea: "Use the selected topic to challenge the user's opinions and deliberately twist their words.",
        type: "process",
    },
    {
        title: "Collect Conversation Text & Images",
        idea: "Preserve interesting conversational moments and selected images for potential use in follow-up messages.",
        type: "collection",
    },
    {
        title: "End Conversation",
        type: "end",
    },
    {
        title: "Generate Follow-up Message",
        idea: "Use collected material to generate a provocative follow-up message.",
        type: "collection",
    },
]

const styles = {
    start: "border-green-600 bg-green-600 text-white",
    end: "border-green-600 bg-green-600 text-white",
    process: "border-slate-500 bg-slate-700 text-white",
    analysis: "border-blue-600 bg-blue-600 text-white",
    collection: "border-amber-700 bg-amber-700 text-white",
}

export function ExpoFlowDiagram() {
    return (
        <div className="my-6 overflow-x-auto rounded-lg border border-border bg-background p-5">
            <div className="flex min-w-[700px] flex-col items-center gap-0">
                {phases.map((phase, index) => (
                    <div
                        key={phase.title}
                        className="flex w-full flex-col items-center"
                    >
                        <div className="group relative z-10 w-72">
                            <div
                                className={`cursor-help rounded-lg border px-4 py-3 text-center text-sm font-medium shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${styles[phase.type as keyof typeof styles]}`}
                            >
                                {phase.title}
                                {phase.subtitle && (
                                    <div className="mt-1 text-xs opacity-80">
                                        {phase.subtitle}
                                    </div>
                                )}
                            </div>

                            {phase.idea && (
                                <div className="pointer-events-none absolute left-full top-1/2 z-20 ml-4 w-64 -translate-y-1/2 translate-x-2 rounded-lg border border-border bg-popover p-3 text-popover-foreground opacity-0 shadow-xl transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
                                    <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                        The idea
                                    </div>
                                    <p className="text-sm leading-5">
                                        {phase.idea}
                                    </p>
                                </div>
                            )}
                        </div>

                        {index !== phases.length - 1 && (
                            <div className="flex h-8 items-center">
                                <div className="h-full w-px bg-border" />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <p className="mt-5 text-center text-xs text-muted-foreground">
                Hover over a phase to explore the reasoning behind it.
            </p>
        </div>
    )
}
