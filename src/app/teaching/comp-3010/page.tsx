import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { teaching } from "@/content/site"
import { pageMetadata } from "@/lib/metadata"

// Single source of truth is teaching.classes; fail the build if it drifts.
const cls = teaching.classes.find((c) => c.slug === "comp-3010")
if (!cls) throw new Error("comp-3010 is missing from teaching.classes")
const { course, semester } = cls

export const metadata = pageMetadata({
  path: "/teaching/comp-3010",
  title: course,
  description: `${course} — taught by Adriano Corbelino II at ${teaching.institution}, ${semester}.`,
})

export default function Comp3010Page() {
  return (
    <section className="flex flex-1 flex-col gap-6 py-12">
      <Link
        href="/teaching"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to teaching
      </Link>

      <header className="flex flex-col gap-2">
        <h1 className="text-sunset text-3xl font-bold lg:text-5xl">{course}</h1>
        <p className="text-muted-foreground">
          {teaching.role} · {teaching.institution} · {semester}
        </p>
      </header>

      <p className="text-muted-foreground">
        <span aria-hidden="true">🚧</span> Course page coming soon — syllabus, schedule, and materials will be
        posted here.
      </p>
    </section>
  )
}
