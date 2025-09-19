import Link from 'next/link'
import Image from 'next/image'

const navigation = [
  { name: 'Services', href: '/services' },
  { name: 'Agents', href: '/agents' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export default function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-matrix-900/20" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                className="h-8 w-auto brightness-0 invert"
                src="/brand/logofinalvector-01.svg"
                alt="ACME"
                width={32}
                height={32}
              />
              <span className="text-xl font-display font-bold text-foreground">
                ACME
              </span>
            </Link>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-matrix-500 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-matrix-900/20 pt-8 md:flex-row">
          <p className="text-sm text-foreground/60">
            © {currentYear} ACME. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-matrix-500 animate-pulse" />
            <span className="text-xs font-mono text-matrix-500/80">
              AI systems online
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}