export default function Header() {
    return (
        <section className="intro" aria-labelledby="intro-title">
            <div className="intro-content">
                <p className="eyebrow"><span className="signal-dot" aria-hidden="true" /> HELLO, WORLD.</p>
                <h1 id="intro-title">Jake <br className="desktop-break" />Lipson<span>.</span></h1>
                <p className="intro-role">Software engineer<span className="accent">.</span></p>
                <p className="intro-location">Based in New York City.</p>
                <div className="intro-actions">
                    <a href="#experience" className="button button-primary">Explore my work <span aria-hidden="true">↓</span></a>
                    <a href="https://github.com/jlips24" className="button button-outline">GitHub <span aria-hidden="true">↗</span></a>
                </div>
            </div>
        </section>
    )
}
