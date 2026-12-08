import React from 'react'
import { navigate } from '../navigate'
import { Button, Eyebrow } from '../components/ui/Primitives'
import { SiteFooter, SiteHeader } from '../components/ui/SiteShell'

export default function NotFoundPage() {
  const go = (href) => (e) => {
    e.preventDefault()
    navigate(href)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F4F2] font-sans text-ink antialiased">
      <SiteHeader />
      <main className="flex flex-1 items-center py-20">
        <div className="mx-auto w-full max-w-[760px] px-5 md:px-10">
          <div className="rounded-[10px] border border-hairline bg-white p-8 md:p-12">
            <Eyebrow tone="light">Page Not Found</Eyebrow>
            <h1 className="mt-4 font-serif text-3xl font-normal text-ink md:text-4xl">
              That page isn&apos;t here.
            </h1>
            <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-ink-muted">
              The link may have moved or been mistyped. Head back to the main site or jump straight to what you need.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button as="a" href="/" variant="dark" onClick={go('/')}>
                Back to Home
              </Button>
              <Button as="a" href="/platform" variant="quiet-light" onClick={go('/platform')}>
                Explore Platform ›
              </Button>
              <Button as="a" href="/how-it-works" variant="quiet-light" onClick={go('/how-it-works')}>
                How It Works ›
              </Button>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
