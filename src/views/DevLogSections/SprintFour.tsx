import {
    Clock3,
    MessageCircle,
    HeartPulse,
    Brain,
    Repeat,
    Gauge,
} from "lucide-react"
import { Diagram } from "../../components/mermaid/Diagram.tsx"
import { ExpoFlowDiagram } from "../../components/mermaid/ExpoFlowDiagram.tsx"

import proofOfConceptImage from "../../assets/img/devlog/poc.png"
import proofOfConceptIntegratedImage from "../../assets/img/devlog/poc-integrated.png"
import gitlabCAImage from "../../assets/img/devlog/gitlab-ca.png"
import pipelineImage from "../../assets/img/devlog/pipeline-ai-ahh.png"
import dashboardImage from "../../assets/img/devlog/dashboard.png"
import cameraImage from "../../assets/img/devlog/camera-image.png"
import researchUIImage from "../../assets/img/devlog/research-ui.png"

const images = {
    sensorSetup: "", // TODO
    proofOfConcept: proofOfConceptImage,
    proofOfConceptIntegrated: proofOfConceptIntegratedImage,
    pipeline: pipelineImage,
    dashboard: dashboardImage,
    camera: cameraImage,
    researchUI: researchUIImage,
    gitlabCA: gitlabCAImage,
}

function DevlogImage({
    src,
    alt,
    caption,
    className = "",
}: {
    src: string
    alt: string
    caption: string
    className?: string
}) {
    if (!src) return null

    return (
        <figure className={`space-y-2 ${className}`}>
            <img
                src={src}
                alt={alt}
                className="w-full rounded-lg border border-border object-contain"
            />
            <figcaption className="text-center text-sm text-muted-foreground">
                {caption}
            </figcaption>
        </figure>
    )
}

export function SprintFour() {
    return (
        <section id="sprint-4" className="scroll-mt-8 space-y-8">
            <h2 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
                Sprint 4 — PoC, Integration & Interaction Design
            </h2>

            <p className="border-t border-border text-sm text-muted-foreground pt-2">
                Last edited:{" "}
                {new Date("21 December 2026").toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                })}
            </p>

            <p className="leading-7 text-muted-foreground">
                A lot has happened during this sprint, and I worked on many
                different parts of the project. Rather than documenting every
                single task, this devlog focuses on the most important
                developments and milestones. The amount of work is also
                reflected in the number of commits made during this period:
            </p>

            <DevlogImage
                src={images.gitlabCA}
                alt="GitLab contribution overview showing my commits in this project"
                caption="GitLab — My commit activity during this project"
                className="mx-auto max-w-2xl"
            />

            <p className="leading-7 text-muted-foreground">
                The start of this sprint focused mostly on turning my research
                into working implementations, refining the exposition concept
                and developing the systems needed to support our interactions.
            </p>

            {/* Proof of Concept */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Proof of Concept (PoC) & Integration
                </h3>

                <p className="text-muted-foreground">
                    Based on my{" "}
                    <a
                        href="https://studio.dev.hihva.nl/dark-tech/projects/2026-2027-semester-1/when-robots-know-your-body/research/physiology/physiological-state-research-expanded/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-caramel underline underline-offset-4"
                    >
                        research
                    </a>{" "}
                    <i>
                        (Identifying Physiological States Through Multimodal
                        Biometric Data)
                    </i>
                    , I built a working proof of concept using two sensors:
                </p>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>
                        <strong>PulseSensor:</strong> Measures pulse-related
                        signals (using photoplethysmography).
                    </li>
                    <li>
                        <strong>Elastech sensor:</strong> Measures respiration.
                    </li>
                </ul>

                <p className="text-muted-foreground">
                    Using these signals, I implemented the{" "}
                    <strong>
                        <a
                            href="https://www.ovid.com/jnls/jmss/fulltext/10.4103/jmss.jmss_169_21~classification-of-human-emotional-states-based-on"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-caramel underline underline-offset-4"
                        >
                            Arousal–Valence model
                        </a>
                    </strong>{" "}
                    to estimate the user's physiological state.
                </p>

                <DevlogImage
                    src={images.proofOfConcept}
                    alt="Proof of Concept producing physiological estimates"
                    caption="Proof of Concept — Live physiological estimates"
                />

                <DevlogImage
                    src={images.proofOfConceptIntegrated}
                    alt="Proof of Concept Integration into real project"
                    caption="Proof of concept — Integrated"
                />

                <figure className={`space-y-2`}>
                    <div className="rounded-lg border border-border bg-muted/40 p-4 font-mono text-sm space-y-2">
                        <p className="text-muted-foreground">
                            <span className="text-green-500">●</span> State
                            prediction: <b>low-energy / subdued</b>
                        </p>
                        <p className="text-muted-foreground">
                            <span className="text-amber-500">●</span> State
                            prediction: <b>stressed / tense</b>
                        </p>
                    </div>
                    <figcaption className="text-center text-sm text-muted-foreground">
                        Proof of Concept — Console Output
                    </figcaption>
                </figure>

                <p className="text-muted-foreground">
                    After confirming that the proof of concept worked as
                    intended, I adapted and integrated it into our project.
                </p>

                <p className="text-muted-foreground">
                    The system now works through dedicated research sessions:
                </p>

                <Diagram
                    chart={`
                        flowchart TD
                            A([Start Research Session])
                            B[Establish Baseline<br/>~60 seconds]
                            C[Estimate Mood &<br/>Physiological State Continuously]
                            D([End Session])
                
                            A --> B
                            B --> C
                            C --> D
                            D -.->|New session| A
                
                            classDef startEnd fill:#16a34a,color:#fff,stroke:#15803d
                            classDef process fill:#64748b,color:#fff,stroke:#475569
                
                            class A,D startEnd
                            class B,C process
                    `}
                />
                <DevlogImage
                    src={images.researchUI}
                    alt="Research Session Form UI"
                    caption="Research Form for Parcticipants"
                />

                <DevlogImage
                    src={images.pipeline}
                    alt="Diagram of the integrated physiological pipeline (AI-generated image)"
                    caption="Integrated physiological pipeline (AI-generated image)"
                />
            </div>

            {/* Expo Idea */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Dark Tech Exposition Idea Finalization
                </h3>

                <p className="text-muted-foreground">
                    User testing exposed a major weakness in our original
                    concept:
                    <br />
                    <strong className="block text-center">
                        There was no clear incentive for users to engage deeply
                        with Reachy.
                    </strong>
                </p>

                <p className="text-muted-foreground">
                    Reachy mainly offered ordinary conversations and reported
                    the user's mood when asked. Its subtle changes in speaking
                    pace and volume were not noticeable enough to make the
                    interaction meaningful.
                </p>

                <p className="text-muted-foreground">
                    <i>I had to push the team to revisit the concept.</i>
                </p>

                <p className="text-muted-foreground">
                    We held a brainstorming and ideation session to explore how
                    Reachy could create more meaningful and provocative
                    interactions. This resulted in a redesigned concept:
                </p>

                <div className="my-6">
                    <p className="mb-3 text-center text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                            Interactive diagram:
                        </span>{" "}
                        Hover over the boxes to explore the reasoning behind
                        each phase.
                    </p>

                    <ExpoFlowDiagram />
                </div>

                <p className="text-muted-foreground">
                    During the conversation, text and selected images are
                    collected. These moments will later be used in Reachy's
                    follow-up messages, forming part of the project's simulated
                    blackmail and harassment concept.
                </p>

                <p className="text-muted-foreground">
                    We are also drafting Terms of Service to establish the
                    conditions of participation and clarify how collected data
                    will be used.
                </p>
            </div>

            {/* Interaction Logger */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Interaction Logger & Dashboard
                </h3>

                <p className="text-muted-foreground">
                    To monitor and analyse these interactions, we developed the{" "}
                    <strong>Interaction Logger</strong>.
                </p>

                <p className="text-muted-foreground">
                    It records every conversational exchange alongside
                    additional information:
                </p>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        {
                            icon: Clock3,
                            title: "Conversation",
                            description:
                                "Timestamps and every spoken utterance.",
                        },
                        {
                            icon: MessageCircle,
                            title: "Speaker / Interlocutor",
                            description: "Who said it: Reachy or the user.",
                        },
                        {
                            icon: HeartPulse,
                            title: "Physiological State",
                            description: "Mood estimates and sensor data.",
                        },
                        {
                            icon: Brain,
                            title: "Reachy's Interpretation",
                            description:
                                "What Reachy thinks is happening and how it plans to respond.",
                        },
                        {
                            icon: Repeat,
                            title: "Conversation Dynamics (CA)",
                            description:
                                "Speaking time, pauses, interruptions and turn-taking.",
                        },
                        {
                            icon: Gauge,
                            title: "Technical Timing",
                            description:
                                "Roundtrip timings for each interaction step.",
                        },
                    ].map((item) => {
                        const Icon = item.icon

                        return (
                            <div
                                key={item.title}
                                className="rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:bg-muted/60"
                            >
                                <div className="mb-2 flex items-center gap-2">
                                    <Icon className="h-5 w-5 text-muted-foreground" />
                                    <p className="font-semibold text-foreground">
                                        {item.title}
                                    </p>
                                </div>
                                <p className="text-sm leading-6 text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        )
                    })}
                </div>

                <div className="space-y-3">
                    <p className="text-muted-foreground">
                        The Conversation Analysis (CA) metrics help us
                        understand the rhythm of an interaction:
                    </p>

                    <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                        <li>Who speaks and for how long.</li>
                        <li>When pauses happen.</li>
                        <li>When someone interrupts.</li>
                        <li>How conversational turns are exchanged.</li>
                    </ul>

                    <p className="text-muted-foreground">
                        Reachy's interpretation combines the conversation with
                        physiological data to estimate what the user might be
                        thinking or feeling, and decide how to respond.
                    </p>

                    <p className="text-muted-foreground">
                        We brought all this data together in an interactive
                        dashboard, where we can replay conversations and explore
                        the underlying graphs and plots.
                    </p>
                </div>

                <DevlogImage
                    src={images.dashboard}
                    alt="Interaction Logger dashboard"
                    caption="Interaction Logger — Dashboard overview"
                />
            </div>

            {/* Camera System */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Camera System <i>(Addition to DTExpo)</i>
                </h3>

                <p className="text-muted-foreground">
                    The camera system and the interaction logger work together.
                    The camera system captures images secretly during
                    conversation.
                </p>

                <p className="text-muted-foreground">
                    Images are currently triggered by two conditions:
                </p>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>The user's estimated mood changes.</li>
                    <li>
                        Reachy's LLM identifies an interesting conversational
                        moment.
                    </li>
                </ul>

                <DevlogImage
                    src={images.camera}
                    alt="Camera system photo in simulation mode"
                    caption="Camera system — Captured moment in simulation mode (Reachy is looking at an empty space)"
                />

                <p className="text-muted-foreground">
                    These images will be used alongside conversation data in
                    Reachy's follow-up messages as part of the simulated
                    blackmail concept.
                </p>

                <p className="text-muted-foreground">
                    The triggering rules are still quite experimental. We will
                    explore additional conditions to determine what works best.
                </p>
            </div>

            {/* Next Steps */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Next Steps till the DTExpo
                </h3>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Improve & Fine-tune Reachy's behaviour.</li>
                    <li>Add the provoking question-deviation system.</li>
                    <li>Further test and refine the biometric estimates.</li>
                    <li>
                        Experiment with camera triggers and capture conditions.
                    </li>
                    <li>
                        Continue developing the dashboard and interaction
                        replay.
                    </li>
                    <li>Implement and test the finalized expo interaction.</li>
                    <li>Finalize the Terms of Service.</li>
                </ul>
            </div>
        </section>
    )
}
