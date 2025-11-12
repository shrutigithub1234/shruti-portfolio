const projects = [
    {
      title: 'InfraLens — Network Visualization Demo',
      desc: 'A simplified demo showing real-time device visualization using React + D3 + WebSockets. Built to demonstrate scalable rendering and performance optimizations for large datasets.',
      tech: ['React', 'D3', 'WebSocket', 'Performance'],
      link: '#'
    },
    {
      title: 'Microfrontend Starter (Nx + Module Federation)',
      desc: 'A minimal microfrontend setup demonstrating isolated deployable apps, shared libraries, and communication patterns.',
      tech: ['Nx', 'Webpack Module Federation', 'TypeScript'],
      link: '#'
    },
    {
      title: 'Performance & Accessibility Case Study',
      desc: 'A before/after example showing bundle-splitting, lazy loading, and accessibility improvements with measurable Lighthouse score gains.',
      tech: ['React', 'Lighthouse', 'a11y'],
      link: '#'
    }
  ]
  
  export default function Projects() {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold pt-4">Projects</h1>
        <div className="grid grid-cols-1 gap-6 mt-4">
          {projects.map(p => (
            <div key={p.title} className="border rounded p-4 bg-white dark:bg-gray-900">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map(t => (
                  <span key={t} className="text-xs px-2 py-1 border rounded">{t}</span>
                ))}
              </div>
              <div className="mt-3">
                <a href={p.link} className="text-sm underline">View project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  