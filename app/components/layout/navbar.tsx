import Link from 'next/link'

export default function Navbar() {
    return (
        <header className="site-header">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <nav className="site-shell site-nav" aria-label="Main navigation">
                <Link className="site-monogram" href="/" aria-label="Jake Lipson home">J<span>/</span>L</Link>
                <div className="nav-links">
                    <Link href="/">Home</Link>
                    <Link href="/#experience">Experience</Link>
                    <a href="https://tinkerteq.com">Blog <span aria-hidden="true">↗</span></a>
                </div>
            </nav>
        </header>
    )
}
