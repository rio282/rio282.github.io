// TODO: add sprint 4 image imports
import proofOfConceptImage from "../../assets/img/devlog/poc.png"

const images = {
    sensorSetup: "",
    proofOfConcept: proofOfConceptImage,
    pipeline: "",
    expoFlow: "",
    dashboard: "",
    interactionReplay: "",
    camera: "",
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
                This sprint focused on turning my research into working
                implementations, refining the exposition concept and developing
                the systems needed to support our interactions.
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
                        className="text-primary underline underline-offset-4"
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
                            className="text-primary underline underline-offset-4"
                        >
                            Arousal–Valence model
                        </a>
                    </strong>{" "}
                    to estimate the user's physiological state.
                </p>

                <DevlogImage
                    src={images.sensorSetup}
                    alt="Physical sensor setup"
                    caption="Proof of concept — Sensor setup"
                />

                <DevlogImage
                    src={images.proofOfConcept}
                    alt="Proof of Concept producing physiological estimates"
                    caption="Proof of Concept — Live physiological estimates"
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
                    After confirming that the proof of concept worked, I adapted
                    and integrated it into our project.
                </p>

                <p className="text-muted-foreground">
                    The system now works through dedicated research sessions:
                </p>

                <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
                    <li>A research session starts.</li>
                    <li>
                        The system spends approximately 60 seconds establishing
                        the user's baseline.
                    </li>
                    <li>
                        Mood and physiological state estimates become available.
                    </li>
                    <li>The baseline resets for each new session.</li>
                </ol>

                <DevlogImage
                    src={images.pipeline}
                    alt="Mermaid diagram of the integrated physiological pipeline"
                    caption="Integrated physiological pipeline"
                />
            </div>

            {/* Expo Idea */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Expo Idea Finalization
                </h3>

                <p className="text-muted-foreground">
                    User testing revealed an important weakness in our original
                    concept: Reachy Mini lacked a clear incentive to provoke
                    meaningful interactions. Simply discussing and reporting
                    someone's mood wasn't enough.
                </p>

                <p className="text-muted-foreground">
                    I pushed the team to revisit the concept. After an extended
                    brainstorming session, we developed a more defined
                    interaction:
                </p>

                <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
                    <li>
                        <strong>Establish baseline:</strong> Reachy introduces
                        itself and establishes the user's physiological
                        baseline.
                    </li>
                    <li>
                        <strong>Provoke:</strong> Reachy asks three difficult
                        and potentially sensitive questions.
                    </li>
                    <li>
                        <strong>Interpret:</strong> Using conversational and
                        biometric data, Reachy identifies the most sensitive
                        topic.
                    </li>
                    <li>
                        <strong>Escalate:</strong> Reachy challenges the user's
                        opinions and deliberately twists their words.
                    </li>
                </ol>

                <DevlogImage
                    src={images.expoFlow}
                    alt="Overview of the revised expo interaction"
                    caption="Revised expo interaction flow"
                />

                <p className="text-muted-foreground">
                    During the conversation, text and selected images are
                    collected. These moments will later be used for Reachy's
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

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Timestamp and conversation text.</li>
                    <li>Interlocutor (Reachy or user).</li>
                    <li>Mood estimate and physiological data.</li>
                    <li>Reachy's interpretation of the interaction.</li>
                    <li>Conversation Analysis Metrics (CA metrics).</li>
                    <li>Technical roundtrip timings.</li>
                </ul>

                <p className="text-muted-foreground">
                    The CA metrics capture turn-taking behaviour, such as
                    speaking duration, pauses and interruptions.
                </p>

                <p className="text-muted-foreground">
                    Reachy's interpretation combines conversational context with
                    physiological data to determine what it intends to achieve
                    or what it believes the user is thinking or feeling.
                </p>

                <p className="text-muted-foreground">
                    We also developed a dashboard that visualizes this data
                    through an interaction replay system and various graphs and
                    plots.
                </p>

                <DevlogImage
                    src={images.dashboard}
                    alt="Interaction Logger dashboard"
                    caption="Interaction Logger — Dashboard overview"
                />

                <DevlogImage
                    src={images.interactionReplay}
                    alt="Conversation replay showing logged interaction data"
                    caption="Dashboard — Interaction replay"
                />
            </div>

            {/* Camera System */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Camera System
                </h3>

                <p className="text-muted-foreground">
                    The camera system complements the interaction logger by
                    capturing images during conversations.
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
                    alt="Camera system setup"
                    caption="Camera system — Setup and captured moments"
                />

                <p className="text-muted-foreground">
                    These images will be used alongside conversation data in
                    Reachy's follow-up messages as part of the simulated
                    blackmail concept.
                </p>

                <p className="text-muted-foreground">
                    The triggering rules are still experimental. We will explore
                    additional conditions to determine what works best.
                </p>
            </div>

            {/* Next Steps */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Next Steps
                </h3>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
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
