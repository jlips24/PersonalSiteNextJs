import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="site-shell site-footer">
            <div className="footer-credit"><Link className="site-monogram" href="/" aria-label="Jake Lipson home">J<span>/</span>L</Link><span>© {new Date().getFullYear()} Jake Lipson</span></div>
            <div className="footer-links">
                <a href="https://www.linkedin.com/in/jakelipson/">LinkedIn <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/jlips24">GitHub <span aria-hidden="true">↗</span></a>
            </div>
        </footer>
    )
}
