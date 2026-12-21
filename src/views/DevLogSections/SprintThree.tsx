import { Check } from "lucide-react"
import ciCdAnalyticsImage from "../../assets/img/devlog/ci-cd-analytics.png"
import oldDoc1Image from "../../assets/img/devlog/old-doc-1.png"
import oldDoc2Image from "../../assets/img/devlog/old-doc-2.png"
import newDoc1Image from "../../assets/img/devlog/new-doc-1.png"
import newDoc2Image from "../../assets/img/devlog/new-doc-2.png"
import researchOverviewImage from "../../assets/img/devlog/researches-overview.png"
import researchC3_0 from "../../assets/img/devlog/my-research-c3-0.png"
import researchC3_1 from "../../assets/img/devlog/my-research-c3-1.png"
import researchC4_0 from "../../assets/img/devlog/my-research-c4-0.png"
import researchC4_1 from "../../assets/img/devlog/my-research-c4-1.png"
import researchSources from "../../assets/img/devlog/my-research-sources.png"

export function SprintThree() {
    return (
        <section id="sprint-3" className="scroll-mt-8 space-y-8">
            <h2 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
                Sprint 3 — Research, Team Structure & Documentation
            </h2>

            <p className="border-t border-border text-sm text-muted-foreground pt-2">
                Last edited:{" "}
                {new Date("30 november 2026").toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                })}
            </p>

            <p className="leading-7 text-muted-foreground">
                This sprint focused on expanding our research, organising team
                responsibilities and improving how we document our work.
            </p>

            {/* Research */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Physiological State Research
                </h3>

                <p className="text-muted-foreground">
                    My research,{" "}
                    <i>
                        Identifying Physiological States Through Multimodal
                        Biometric Data
                    </i>
                    , has progressed through Chapter 4. Chapter 5 is currently
                    in progress. Which means the seconds hardest part is
                    finished.
                </p>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Chapters 1–4 completed.</li>
                    <li>Chapter 5 in progress.</li>
                    <li>Proof of concept planned as the next step.</li>
                </ul>

                <div>
                    <a
                        href="https://studio.dev.hihva.nl/dark-tech/projects/2026-2027-semester-1/when-robots-know-your-body/research/physiology/physiological-state-research-expanded/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-caramel underline underline-offset-4"
                    >
                        View the full research
                    </a>
                    <span> (it's a lot)</span>
                </div>

                <details className="group rounded-lg border border-border">
                    <summary className="cursor-pointer px-4 py-3 font-medium text-foreground hover:bg-muted/50">
                        View research screenshots
                    </summary>

                    <div className="grid grid-cols-1 gap-4 border-t border-border p-4 md:grid-cols-2">
                        <figure className="space-y-2">
                            <img
                                src={researchC3_0}
                                alt="Screenshot of a section from Chapter 3"
                                className="w-full rounded-lg border border-border object-contain"
                            />
                            <figcaption className="text-center text-sm text-muted-foreground">
                                Chapter 3 — Research content
                            </figcaption>
                        </figure>

                        <figure className="space-y-2">
                            <img
                                src={researchC3_1}
                                alt="Comparison between ECG and PPG"
                                className="w-full rounded-lg border border-border object-contain"
                            />
                            <figcaption className="text-center text-sm text-muted-foreground">
                                Chapter 3 — ECG and PPG comparison
                            </figcaption>
                        </figure>

                        <figure className="space-y-2">
                            <img
                                src={researchC4_0}
                                alt="Mathematical formula for IBI respiration"
                                className="w-full rounded-lg border border-border object-contain"
                            />
                            <figcaption className="text-center text-sm text-muted-foreground">
                                Chapter 4 — IBI(resp) formula
                            </figcaption>
                        </figure>

                        <figure className="space-y-2">
                            <img
                                src={researchC4_1}
                                alt="Python code for a possible implementation"
                                className="w-full rounded-lg border border-border object-contain"
                            />
                            <figcaption className="text-center text-sm text-muted-foreground">
                                Chapter 4 — Possible Python implementation
                            </figcaption>
                        </figure>

                        <figure className="space-y-2 md:col-span-2">
                            <img
                                src={researchSources}
                                alt="Beginning of the research sources section"
                                className="mx-auto w-full rounded-lg border border-border object-contain md:w-3/4"
                            />
                            <figcaption className="text-center text-sm text-muted-foreground">
                                Research — Sources
                            </figcaption>
                        </figure>
                    </div>
                </details>

                <p className="text-muted-foreground">
                    I've also pushed the team members to do more research to
                    support our decisions (quality over quantity).
                </p>
                <figure className="space-y-2">
                    <img
                        src={researchOverviewImage}
                        alt="Research overview"
                        className="mx-auto w-1/6 rounded-lg border border-border object-contain"
                    />
                    <figcaption className="text-center text-sm text-muted-foreground">
                        Overview of all research done this sprint
                    </figcaption>
                </figure>
            </div>

            {/* Task delegation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Task Delegation & Team Responsibilities
                </h3>

                <p className="text-muted-foreground">
                    Tasks were divided according to each member's
                    specialisation:
                </p>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>
                        <strong>AI:</strong> AI-related development and
                        research. Creating our own AI-pipeline and making the
                        blueprint for implementing HvA's own AI.
                    </li>
                    <li>
                        <strong>Creative Technology:</strong> Creative and
                        interactive development and environment centered around
                        the Dark Tech Expo.
                    </li>
                    <li>
                        <strong>Embedded:</strong> Hardware and embedded
                        development backed by qualitative research.
                    </li>
                </ul>

                <p className="text-muted-foreground">
                    We also assigned organisational responsibilities:
                </p>

                <table className="w-full border-collapse text-left text-muted-foreground">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="px-4 py-2 font-semibold text-foreground">
                                Member
                            </th>
                            <th className="px-4 py-2 font-semibold text-foreground">
                                Responsibility
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-border">
                            <td className="px-4 py-2">R</td>
                            <td className="px-4 py-2">
                                Coordinate the team, facilitate meetings and act
                                as the point of contact.
                            </td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-4 py-2">N</td>
                            <td className="px-4 py-2">
                                Maintain the daily planning and communicate
                                deadlines.
                            </td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-4 py-2">C</td>
                            <td className="px-4 py-2">
                                Maintain the planning in our live documentation.
                            </td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-4 py-2">Y</td>
                            <td className="px-4 py-2">
                                Lead standups and meetings and document them in
                                our live documentation.
                            </td>
                        </tr>
                        <tr className="border-b border-border">
                            <td className="px-4 py-2">D</td>
                            <td className="px-4 py-2">
                                Monitor (GitLab) issues and documentation
                                quality.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Communication */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Communication & Documentation
                </h3>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Daily standups are now part of our routine.</li>
                    <li>
                        <a
                            href="https://studio.dev.hihva.nl/dark-tech/projects/2026-2027-semester-1/when-robots-know-your-body/sprints/collaboration-contract/"
                            target="_blank"
                            rel="noreferrer"
                            className="underline underline-offset-4 transition-colors hover:text-foreground"
                        >
                            Meetings and updates are documented in our live
                            documentation.
                        </a>
                    </li>
                    <li>
                        Team communication and coordination have significantly
                        improved.
                    </li>
                </ul>

                <p className="text-muted-foreground">
                    We also improved the structure, layout, design and
                    consistency of our documentation:
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <figure className="space-y-2">
                        <img
                            src={oldDoc1Image}
                            alt="Previous documentation example"
                            className="w-full rounded-lg border border-border object-contain"
                        />
                        <figcaption className="text-center text-sm text-muted-foreground">
                            Previous documentation
                        </figcaption>
                    </figure>

                    <figure className="space-y-2">
                        <img
                            src={newDoc1Image}
                            alt="Updated documentation example"
                            className="w-full rounded-lg border border-border object-contain"
                        />
                        <figcaption className="text-center text-sm text-muted-foreground">
                            Updated documentation
                        </figcaption>
                    </figure>

                    <figure className="space-y-2">
                        <img
                            src={oldDoc2Image}
                            alt="Previous documentation example"
                            className="w-full rounded-lg border border-border object-contain"
                        />
                        <figcaption className="text-center text-sm text-muted-foreground">
                            Previous documentation
                        </figcaption>
                    </figure>

                    <figure className="space-y-2">
                        <img
                            src={newDoc2Image}
                            alt="Updated documentation example"
                            className="w-full rounded-lg border border-border object-contain"
                        />
                        <figcaption className="text-center text-sm text-muted-foreground">
                            Updated documentation
                        </figcaption>
                    </figure>
                </div>
            </div>

            {/* CI/CD */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Documenting Our Progress
                </h3>

                <p className="text-muted-foreground">
                    We have started documenting more of our development work.
                    Previously, much of this activity was not recorded. The
                    overview below reflects this improvement.
                </p>

                <figure className="space-y-2">
                    <img
                        src={ciCdAnalyticsImage}
                        alt="Overview of documented development activity"
                        className="w-full rounded-lg border border-border object-contain"
                    />
                    <figcaption className="text-center text-sm text-muted-foreground">
                        More development activity is now being documented
                    </figcaption>
                </figure>
            </div>

            {/* Next steps */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Next Steps
                </h3>

                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                    <li>Finish Chapter 5 of the research.</li>
                    <li>Start developing the proof of concept.</li>
                    <li>
                        Continue improving team coordination and documentation.
                    </li>
                </ul>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                    Applied Feedback
                </h3>

                <p className="text-muted-foreground">
                    This is the feedback that I had gotten from my learning
                    group, and already implemented:
                </p>

                <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-green-500" />
                        <span>
                            Use more images, make the devlog more visual instead
                            of story-like.
                        </span>
                    </li>
                    <li className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-green-500" />
                        <span>
                            Show GitLab statistics to prove that more work was
                            documented.
                        </span>
                    </li>
                    <li className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-green-500" />
                        <span>
                            Show comparison screenshots of work your research so
                            the user gets an overview. An explanation would be
                            too technical/complex for a regular reader.
                        </span>
                    </li>
                </ul>
            </div>
        </section>
    )
}
