import type { Metadata } from "next"
import Link from "next/link"

import { teaching, type TeachingClass } from "@/content/site"

export const metadata: Metadata = {
  title: "Teaching",
  description: "Courses taught by Adriano Corbelino II, by semester.",
  alternates: {
    canonical: "/teaching",
  },
}

// chronological order of seasons within a year
const SEASON_ORDER = ["Winter", "Spring", "Summer", "Fall"]

// "<Season> <Year>" → sortable number, so newest sorts first
function semesterRank(semester: string) {
  const [season, year] = semester.split(" ")
  return Number(year) * 10 + SEASON_ORDER.indexOf(season)
}

// group the flat class list into [semester, classes[]] pairs, newest first
function bySemester(classes: typeof teaching.classes) {
  const groups = new Map<string, TeachingClass[]>()
  for (const cls of classes) {
    const list = groups.get(cls.semester) ?? []
    list.push(cls)
    groups.set(cls.semester, list)
  }
  return [...groups.entries()].sort(
    ([a], [b]) => semesterRank(b) - semesterRank(a)
  )
}

export default function TeachingPage() {
  const semesters = bySemester(teaching.classes)

  return (
    <section className="flex flex-1 flex-col gap-8 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-sunset text-4xl font-bold lg:text-6xl">Teaching</h1>
        <p className="text-muted-foreground">
          {teaching.role} · {teaching.institution}
        </p>
      </header>

      <ol className="relative ml-2 space-y-8 border-l border-border pl-8">
        {semesters.map(([semester, classes]) => (
          <li key={semester} className="relative">
            {/* node dot sitting on the rail */}
            <span
              aria-hidden
              className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full bg-primary ring-4 ring-background"
            />
            <h2 className="text-lg font-semibold text-[hsl(var(--gold))]">
              {semester}
            </h2>
            <ul className="mt-2 space-y-1">
              {classes.map((cls) => (
                <li key={cls.course} className="text-foreground">
                  {cls.slug ? (
                    <Link
                      href={`/teaching/${cls.slug}`}
                      className="text-[hsl(var(--rose))] underline underline-offset-4 transition-colors hover:text-primary"
                    >
                      {cls.course}
                    </Link>
                  ) : (
                    cls.course
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
