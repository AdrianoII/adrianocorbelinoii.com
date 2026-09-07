import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 py-12 text-center">
      <h1 className="text-sunset text-5xl font-bold lg:text-7xl">404</h1>
      <p className="text-muted-foreground">This page could not be found.</p>
      <Link
        href="/"
        className="text-[hsl(var(--rose))] underline underline-offset-4 transition-colors hover:text-primary"
      >
        Back to the home page
      </Link>
    </section>
  )
}
