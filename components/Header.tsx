import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-6 py-4">
        <div>
          <Link href="/" className="text-lg font-semibold">
            Shruti Kelkar | Senior Frontend Engineer
          </Link>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Case Studies</Link>
          <Link href="https://github.com/" target="_blank" rel="noreferrer">GitHub</Link>
          <Link href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
