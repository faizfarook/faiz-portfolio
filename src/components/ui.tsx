import { clsx } from "clsx";

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="max-w-4xl mx-auto px-4 py-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">{title}</h2>
            {children}
        </section>
    );
}

export function Card({ children }: { children: React.ReactNode }) {
    return <div className="rounded-2xl border border-white/10 bg-white/5 p-5">{children}</div>;
}

export function Badge({ children }: { children: React.ReactNode }) {
    return <span className="text-xs px-2 py-1 rounded bg-white/10">{children}</span>;
}

export function Row({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={clsx("grid gap-4 md:grid-cols-2", className)}>{children}</div>;
}
