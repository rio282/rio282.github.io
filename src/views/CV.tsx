import { Download, ExternalLink } from "lucide-react"
import { GlassButton } from "@/components/liquid-glass"
import PageShell from "../components/PageShell"
import CVNonAnonymizedVer from "../assets/docs/cv.pdf"

export default function CV() {
    return (
        <PageShell
            path="~/cv"
            title="Curriculum Vitae"
            actions={
                <>
                    <GlassButton asChild size="lg" icon={<ExternalLink />}>
                        <a
                            href={CVNonAnonymizedVer}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Open
                        </a>
                    </GlassButton>

                    <GlassButton
                        asChild
                        size="lg"
                        material="tinted"
                        icon={<Download />}
                        className="bg-primary text-primary-foreground"
                    >
                        <a href={CVNonAnonymizedVer} download>
                            Download
                        </a>
                    </GlassButton>
                </>
            }
        >
            <div className="overflow-hidden rounded-2xl border border-border bg-secondary/70">
                <iframe
                    src={CVNonAnonymizedVer}
                    title="Curriculum Vitae"
                    className="h-[75dvh] w-full md:h-[900px]"
                />
            </div>
        </PageShell>
    )
}
