import { Routes, Route } from "react-router-dom"

import Sidebar from "./components/Sidebar"
import Projects from "./views/Projects"
import Archive from "./views/Archive"
import About from "./views/About"
import CV from "./views/CV"
import Terminal from "./views/Terminal"
import DevLog from "./views/-zDevLog.tsx"

export default function App() {
    return (
        <div className="relative isolate flex h-dvh w-screen flex-col gap-3 overflow-hidden p-3 text-foreground md:flex-row">
            {/* The scene behind every glass surface. */}
            <div
                aria-hidden
                className="glass-backdrop pointer-events-none fixed inset-0 -z-10"
            />

            <Sidebar />

            <main className="min-w-0 flex-1 overflow-auto rounded-3xl">
                <Routes>
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/archive" element={<Archive />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/cv" element={<CV />} />
                    <Route path="/-zdevlog" element={<DevLog />} />
                    <Route path="*" element={<Terminal />} />
                </Routes>
            </main>
        </div>
    )
}
