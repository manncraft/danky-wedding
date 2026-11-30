export default function Nav() {
  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const href = e.currentTarget.getAttribute('href')!
    const el = document.getElementById(href.slice(1))
    if (!el) return
    history.replaceState(null, '', href)
    el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a
        href="#faqs"
        onClick={scrollToSection}
        className="fixed top-3 right-4 z-50 sm:hidden px-4 py-1.5 text-sm btn-dark rounded whitespace-nowrap"
      >
        FAQ
      </a>
      <nav className="hidden sm:flex sm:sticky top-0 z-50 bg-[var(--light-bg)] border-b border-[var(--border-color)] px-6 py-3 items-center justify-center sm:justify-end">
        <ul className="flex flex-wrap gap-4 justify-center text-sm">
          <li><a href="#date-and-time" onClick={scrollToSection} className="hover:underline">When &amp; Where</a></li>
          <li><a href="#dress-code" onClick={scrollToSection} className="hover:underline">Info</a></li>
          <li><a href="#timeline" onClick={scrollToSection} className="hover:underline">Timeline</a></li>
          <li><a href="#faqs" onClick={scrollToSection} className="hover:underline">FAQ</a></li>
        </ul>
      </nav>
    </>
  )
}
