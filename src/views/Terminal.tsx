import React, { useEffect, useRef, useState } from "react"
import { GlassButton } from "@/components/liquid-glass"
import { useNavigate } from "react-router-dom"
import { SquareTerminal } from "lucide-react"
import PageShell from "../components/PageShell"

type CommandOutput = {
    command: string
    lines: string[]
}

const commands = [
    "help",
    "about",
    "projects",
    "skills",
    "cv",
    "devlog",
    "ls",
    "clear",
]

const commandDescriptions: Record<string, string> = {
    help: "show available commands",
    about: "about me",
    projects: "open projects",
    skills: "show technical skills",
    cv: "open my CV",
    devlog: "open my devlog (school assignment)",
    ls: "list available sections",
    clear: "clear the terminal",
}

export default function Terminal() {
    const navigate = useNavigate()

    const [input, setInput] = useState("")
    const [outputs, setOutputs] = useState<CommandOutput[]>([])

    const [commandHistory, setCommandHistory] = useState<string[]>([])
    const [historyIndex, setHistoryIndex] = useState(-1)

    const inputRef = useRef<HTMLInputElement>(null)
    const terminalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    useEffect(() => {
        terminalRef.current?.scrollTo({
            top: terminalRef.current.scrollHeight,
            behavior: "smooth",
        })
    }, [outputs])

    function executeCommand(command: string) {
        switch (command) {
            case "help":
                // TODO: use commandDescriptions
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: [
                            "Available commands:",
                            "",
                            "  help       Show available commands",
                            "  about      About me",
                            "  projects   Open projects",
                            "  skills     Show technical skills",
                            "  cv         Open my CV",
                            "  devlog     Open my devlog (school assignment)",
                            "  ls         List available sections",
                            "  clear      Clear the terminal",
                        ],
                    },
                ])
                break

            case "about":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: ["Opening about..."],
                    },
                ])

                navigate("/about")
                break

            case "projects":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: ["Opening projects..."],
                    },
                ])

                navigate("/projects")
                break

            case "skills":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: [
                            "@TODO",
                            "Technical skills",
                            "----------------",
                            "",
                            "Frontend",
                            "  React",
                            "  TypeScript",
                            "  Vite",
                            "  Tailwind CSS",
                            "",
                            "Backend",
                            "  Python",
                            "  Node.js",
                            "",
                            "Tools",
                            "  Git",
                            "  Linux",
                            "  Docker",
                        ],
                    },
                ])
                break

            case "cv":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: ["Opening CV..."],
                    },
                ])

                navigate("/cv")
                break

            case "ls":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: [
                            "projects/",
                            "experiments/",
                            "systems/",
                            "research/",
                            "archive/",
                            "about/",
                            "cv/",
                        ],
                    },
                ])
                break

            case "devlog":
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: ["Opening devlog..."],
                    },
                ])
                navigate("/-zdevlog")
                break

            default:
                setOutputs((current) => [
                    ...current,
                    {
                        command,
                        lines: [
                            `command not found: ${command}`,
                            "",
                            "Type 'help' to see available commands.",
                        ],
                    },
                ])
        }
    }

    function runCommand() {
        const command = input.trim().toLowerCase()

        if (!command) {
            return
        }

        if (command === "clear") {
            setOutputs([])
            setInput("")
            setHistoryIndex(-1)
            return
        }

        executeCommand(command)

        setCommandHistory((current) => {
            // Don't add duplicate consecutive commands
            if (current[current.length - 1] === command) {
                return current
            }

            return [...current, command]
        })

        setHistoryIndex(-1)
        setInput("")
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            event.preventDefault()
            runCommand()
            return
        }

        if (event.key === "ArrowUp") {
            event.preventDefault()

            if (commandHistory.length === 0) {
                return
            }

            const nextIndex =
                historyIndex === -1
                    ? commandHistory.length - 1
                    : Math.max(0, historyIndex - 1)

            setHistoryIndex(nextIndex)
            setInput(commandHistory[nextIndex])

            return
        }

        if (event.key === "ArrowDown") {
            event.preventDefault()

            if (historyIndex === -1) {
                return
            }

            const nextIndex = historyIndex + 1

            if (nextIndex >= commandHistory.length) {
                setHistoryIndex(-1)
                setInput("")
                return
            }

            setHistoryIndex(nextIndex)
            setInput(commandHistory[nextIndex])

            return
        }

        if (event.key === "Tab") {
            event.preventDefault()

            const value = input.trim().toLowerCase()

            if (!value) {
                return
            }

            const matches = commands.filter((command) =>
                command.startsWith(value)
            )

            if (matches.length === 1) {
                setInput(matches[0])
                return
            }

            if (matches.length > 1) {
                setOutputs((current) => [
                    ...current,
                    {
                        command: input,
                        lines: [
                            "Possible commands:",
                            "",
                            ...matches.map((command) => `  ${command}`),
                        ],
                    },
                ])
            }
        }
    }

    function focusTerminal() {
        inputRef.current?.focus()
    }

    return (
        <PageShell path="~/rio282/" icon={SquareTerminal}>
            <div
                ref={terminalRef}
                onClick={focusTerminal}
                className="h-162.5 overflow-y-auto rounded-2xl border border-border bg-secondary/85 font-mono text-sm text-secondary-foreground shadow-sm"
            >
                {/* window bar */}
                <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
                    <span className="size-3 rounded-full bg-accent" />
                    <span className="size-3 rounded-full bg-primary" />
                    <span className="size-3 rounded-full bg-hover" />
                    <span className="ml-3 text-xs text-muted-foreground">
                        rio282@github.io — ~/rio282
                    </span>
                </div>

                <div className="p-6">
                    {/* welcome message */}
                    <div className="mb-6">
                        <div className="font-semibold text-accent">
                            Welcome to ~/rio282
                        </div>

                        <div className="mt-2">
                            This is an interactive portfolio terminal.
                        </div>

                        <div>
                            Type{" "}
                            <button
                                type="button"
                                onClick={() => {
                                    setInput("help")
                                    inputRef.current?.focus()
                                }}
                                className="cursor-pointer text-accent underline decoration-dotted underline-offset-4 hover:opacity-80"
                            >
                                help
                            </button>{" "}
                            to see available commands.
                        </div>
                    </div>

                    {/* command output */}
                    {outputs.map((output, index) => (
                        <div key={index} className="mb-5">
                            <div className="flex">
                                <span className="mr-2 shrink-0 text-accent">
                                    ~/rio282 $
                                </span>

                                <span>{output.command}</span>
                            </div>

                            <div className="mt-2 whitespace-pre-wrap">
                                {output.lines.map((line, lineIndex) => (
                                    <div key={lineIndex}>
                                        {line || " "}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* current prompt */}
                    <div className="flex items-center">
                        <span className="mr-2 shrink-0 text-accent">
                            ~/rio282 $
                        </span>

                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(event) => {
                                setInput(event.target.value)
                                setHistoryIndex(-1)
                            }}
                            onKeyDown={handleKeyDown}
                            className="min-w-0 flex-1 bg-transparent text-secondary-foreground caret-accent outline-none placeholder:text-muted-foreground"
                            autoComplete="off"
                            autoCapitalize="off"
                            autoCorrect="off"
                            spellCheck={false}
                            aria-label="Terminal command"
                        />
                    </div>
                </div>
            </div>

            {/* help bar */}
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>
                    <kbd className="font-mono text-foreground">Enter</kbd>{" "}
                    execute
                </span>

                <span>
                    <kbd className="font-mono text-foreground">↑↓</kbd>{" "}
                    history
                </span>

                <span>
                    <kbd className="font-mono text-foreground">Tab</kbd>{" "}
                    autocomplete
                </span>

                <span>
                    <kbd className="font-mono text-foreground">help</kbd>{" "}
                    commands
                </span>
            </div>

            {/* quick commands */}
            <div className="mt-8 flex flex-wrap gap-3">
                {commands
                    .filter((command) => command !== "clear")
                    .map((command) => (
                        <GlassButton
                            key={command}
                            size="lg"
                            title={commandDescriptions[command]}
                            onClick={() => {
                                setInput(command)
                                inputRef.current?.focus()
                            }}
                        >
                            {command}
                        </GlassButton>
                    ))}
            </div>
        </PageShell>
    )
}
