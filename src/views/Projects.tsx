import { useState } from "react"
import { motion } from "framer-motion"
import { X } from "lucide-react"
import { siIcon, siReact, siTypescript, siVite } from "simple-icons"
import { GlassButton, GlassCard } from "@/components/liquid-glass"
import PageShell from "../components/PageShell"
import SkillIcon from "../components/SkillIcon.tsx"
import portfolioImage from "../assets/projects/portfolio.png"

type Skill = {
    name: string
    icon: typeof siIcon
}

type Project = {
    name: string
    skills: Skill[]
    image: string
}

const projects: Project[] = [
    {
        name: "Portfolio",
        skills: [
            { name: "React", icon: siReact },
            { name: "Vite", icon: siVite },
            { name: "TypeScript", icon: siTypescript },
        ],
        image: portfolioImage,
    },
]

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <PageShell path="~/projects" title="Projects">
            <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-start lg:gap-8">
                <div className="min-w-0 flex-1 overflow-x-auto rounded-2xl border border-border bg-secondary/70">
                    <table className="w-full border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-border text-left font-mono text-xs tracking-wider text-muted-foreground uppercase">
                                <th className="px-4 py-3 font-medium">
                                    Project
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Skills
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {projects.map((project) => {
                                const selected =
                                    selectedProject?.name === project.name

                                return (
                                    <tr
                                        key={project.name}
                                        onClick={() =>
                                            setSelectedProject(
                                                selected ? null : project
                                            )
                                        }
                                        className={`cursor-pointer transition-colors ${
                                            selected
                                                ? "bg-primary/60"
                                                : "hover:bg-hover/60"
                                        }`}
                                    >
                                        <td className="px-4 py-3 font-medium text-foreground">
                                            {project.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap items-center gap-2">
                                                {project.skills.map((skill) => (
                                                    <span
                                                        key={skill.name}
                                                        title={skill.name}
                                                        className="flex items-center gap-2 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground"
                                                    >
                                                        <SkillIcon
                                                            icon={skill.icon}
                                                        />
                                                        {skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {selectedProject && (
                    <motion.div
                        key={selectedProject.name}
                        className="w-full shrink-0 lg:w-96"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <GlassCard className="relative p-3">
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.name}
                                className="pointer-events-none h-auto w-full rounded-[20px] object-cover select-none"
                            />

                            <div className="flex items-center justify-between gap-2 px-2 pt-3 pb-1">
                                <span className="font-semibold text-foreground">
                                    {selectedProject.name}
                                </span>

                                <GlassButton
                                    size="sm"
                                    material="tinted"
                                    aria-label="Close preview"
                                    icon={<X />}
                                    className="w-8 bg-primary !px-0 text-primary-foreground"
                                    onClick={() => setSelectedProject(null)}
                                />
                            </div>
                        </GlassCard>
                    </motion.div>
                )}
            </div>
        </PageShell>
    )
}
