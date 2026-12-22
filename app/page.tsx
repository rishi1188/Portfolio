import { notFound } from 'next/navigation'
import { PortfolioNav } from '@/components/portfolio-nav'
import { PortfolioSections } from '@/components/portfolio-sections'
import { cms } from '@/lib/cms'

export default async function Home() {
  const profile = await cms.getEntry('portfolio', 'rishi')
  if (!profile) notFound()

  return (
    <>
      <PortfolioNav name={profile.data.name} />
      <PortfolioSections data={profile.data} />
      <footer className="border-t border-border px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <span>{profile.data.name}</span>
          <span>© {new Date().getFullYear()} · Built with care.</span>
        </div>
      </footer>
    </>
  )
}
