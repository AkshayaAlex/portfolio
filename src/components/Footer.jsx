import { FOOTER, PROFILE } from '../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-hairline bg-alabaster">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-vermilion" />
          <span className="text-carbon">{PROFILE.name}</span>
          <span>·</span>
          <span>{year}</span>
        </div>

        <span>{FOOTER.note}</span>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-carbon transition-colors hover:text-vermilion cursor-pointer"
          aria-label="Scroll back to top"
        >
          <span>Back to top</span>
          <span>↑</span>
        </button>
      </div>
    </footer>
  )
}
