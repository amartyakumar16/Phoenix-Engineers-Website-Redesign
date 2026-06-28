import { Link } from 'react-router-dom'
import { company } from '../../data/company.js'
import { productFamilies } from '../../data/products.js'
import { ShieldIcon } from './TopUtilityBar.jsx'

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects & Gallery' },
  { to: '/clients', label: 'Clients' },
  { to: '/about#careers', label: 'Career' },
  { to: '/contact', label: 'Contact' },
]

/** Multi-column footer — sitemap, certifications, contact, legal, login — PRD §5.17. */
export default function Footer() {
  return (
    <footer className="border-t border-tan bg-[#F7F4EC] px-6 pt-16 text-warmgrey md:px-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.02em] text-graphite">{company.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Fire protection, detection, security and industrial utility systems — designed, installed
            and maintained for India's heavy industry since 2010.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-graphite">
            <span className="flex items-center gap-1.5 rounded border border-tan bg-white px-3 py-1.5">
              <ShieldIcon className="text-ember" /> {company.iso}
            </span>
            <span className="rounded border border-tan bg-white px-3 py-1.5">{company.standards}</span>
          </div>
        </div>

        <nav aria-label="Company">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E8674]">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {companyLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-warmgrey hover:text-ember">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E8674]">Products</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {productFamilies.map((f) => (
              <li key={f.id}>
                <Link to={`/products#${f.id}`} className="text-warmgrey hover:text-ember">
                  {f.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E8674]">Contact</p>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>
              {company.address[0]}
              <br />
              {company.address[1]}
            </p>
            <p>
              <a href={company.phoneHref} className="hover:text-ember">{company.phone}</a>
            </p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-ember">{company.email}</a>
            </p>
            <p>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="font-semibold text-ember hover:text-[#C93518]">
                WhatsApp us
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-tan py-6 text-[13px] sm:flex-row sm:items-center">
        <p>© 2026 Phoenix Engineers, Jamshedpur. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#csr" className="hover:text-ember">CSR</a>
          <a href="#login" className="hover:text-ember">Member's Login</a>
        </div>
      </div>
    </footer>
  )
}
