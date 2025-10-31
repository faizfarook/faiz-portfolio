import Link from "next/link";
import { links } from "@/data/content";

export default function Nav() {
    return (
        <nav className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
            <span className="font-semibold">FF</span>
            <div className="flex gap-4 text-sm">
                <Link href="#projects">Projects</Link>
                <Link href="#experience">Experience</Link>
                <a href={links.resume_emb} target="_blank">Resume (Embedded)</a>
                <a href={links.resume_swe} target="_blank">Resume (SWE)</a>
            </div>
        </nav>
    );
}
