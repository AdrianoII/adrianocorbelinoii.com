import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata({
  path: "/projects",
  title: "Projects",
  description:
    "Projects by Adriano Corbelino II across programming languages, formal verification, and systems programming. Coming soon.",
})

export default function ProjectsPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <h1 className="text-sunset text-4xl font-bold lg:text-6xl">Projects</h1>
      <p className="text-lg text-muted-foreground lg:text-xl">
        <span aria-hidden="true">🚧</span> Coming soon — something interactive is in the works.
      </p>
    </section>
  )
}
