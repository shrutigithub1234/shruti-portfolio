import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="pt-6">
        <h1 className="text-3xl font-bold">Shruti Kelkar</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Results-driven Senior Frontend Engineer with 10+ years of experience in building scalable web applications using React, TypeScript, and modern frontend architecture.
        </p>
        <div className="mt-4 flex gap-4">
          <Link href="/projects" className="px-4 py-2 bg-gray-900 text-white rounded">
            View Projects
          </Link>
          <a href="mailto:you@example.com" className="px-4 py-2 border rounded">
            Contact
          </a>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Skills</h2>
        <ul className="grid grid-cols-2 gap-2 mt-3 text-sm text-gray-700 dark:text-gray-300">
          <li>React & React Query</li>
          <li>TypeScript</li>
          <li>Next.js</li>
          <li>Microfrontends (Module Federation)</li>
          <li>Performance & Lighthouse</li>
          <li>Accessibility (WCAG)</li>
        </ul>
      </section>
    </div>
  )
}
