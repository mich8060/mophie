import { Link, NavLink, useLocation } from 'react-router-dom'
import { MophieLogo } from './MophieLogo'

const marketNavClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-white' : 'text-white/80 hover:text-white'
  }`

export function SiteHeader() {
  const { pathname } = useLocation()
  const overviewActive = pathname === '/'

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          aria-label="mophie refresh home"
        >
          <MophieLogo />
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 sm:gap-x-8">
            <li>
              <Link
                to="/#overview"
                className={`text-sm font-medium transition-colors ${
                  overviewActive ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                Overview
              </Link>
            </li>
            <li>
              <NavLink to="/market" className={marketNavClass}>
                Market
              </NavLink>
            </li>
            <li>
              <NavLink to="/brand-guidelines" className={marketNavClass} title="Brand guidelines">
                Brand
              </NavLink>
            </li>
            <li>
              <NavLink to="/website-evaluation" className={marketNavClass} title="Website evaluation">
                Website
              </NavLink>
            </li>
            <li>
              <NavLink to="/competitive-analysis" className={marketNavClass} title="Competitive analysis">
                Competition
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
