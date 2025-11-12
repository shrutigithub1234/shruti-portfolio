import React, { ReactNode, useEffect, useState } from 'react'
import Head from 'next/head'
import Header from './Header'

export default function Layout({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen text-black dark:text-white bg-white dark:bg-[#0b1220] transition-colors">
      <Head>
        <title>Shruti Kelkar | Senior Frontend Engineer</title>
        <meta name="description" content="Senior Frontend Engineer — React, TypeScript, Microfrontends, Performance" />
      </Head>
      <Header />
      <main className="max-w-4xl mx-auto p-6">{mounted && children}</main>
      <footer className="text-center p-6 text-sm text-gray-500">© {new Date().getFullYear()} Shruti Kelkar</footer>
    </div>
  )
}
