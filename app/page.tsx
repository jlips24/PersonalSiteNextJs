import Header from './components/index/header'
import AboutMe from './components/index/about_me'
import WorkHistory from './components/index/work_history'
import ScrollReveal from './components/index/scroll_reveal'

export default function Home() {
    return (
        <main id="main-content" className="site-shell">
            <ScrollReveal />
            <div className="intro-grid">
                <Header />
                <AboutMe />
            </div>
            <WorkHistory />
            <section className="elsewhere-section" aria-labelledby="elsewhere-heading">
                <div className="section-heading">
                    <div><p className="eyebrow">02 / ELSEWHERE</p><h2 id="elsewhere-heading">Beyond work</h2></div>
                </div>
                <div className="elsewhere-grid">
                    <a href="https://tinkerteq.com" className="elsewhere-card">
                        <span className="elsewhere-label">WRITING</span><span className="elsewhere-arrow" aria-hidden="true">↗</span>
                        <h3>Tinker Teq</h3><p>My blog on technology and personal projects.</p>
                    </a>
                    <a href="https://github.com/jlips24" className="elsewhere-card">
                        <span className="elsewhere-label">CODE</span><span className="elsewhere-arrow" aria-hidden="true">↗</span>
                        <h3>GitHub</h3><p>Explore my repositories and projects.</p>
                    </a>
                </div>
            </section>
        </main>
    )
}
