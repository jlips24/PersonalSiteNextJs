import type { CSSProperties } from 'react'

// A deterministic vertical collision model. Heights are in ems so the
// same physical motion scales with the responsive heading.
const gravity = 5.4
const restitution = 0.24
const namePhysics = [
    [1.16, -6, -1.7], [0.96, 5, 1.5], [1.30, -3, -1.0], [0.84, 6, 2.0],
    [1.12, 5, 1.6], [1.36, -6, -1.8], [0.82, 4, 0.7], [1.24, -4, -1.2],
    [1.0, 5, 1.1], [0.94, -5, -1.8], [1.22, 2, 0.8],
] as const

function NameWord({ text, offset }: { text: string; offset: number }) {
    return (
        <span className="name-word" aria-hidden="true">
            {Array.from(text).map((letter, index) => {
                const [height, releaseAngle, restAngle] = namePhysics[offset + index]
                const fallTime = Math.sqrt(2 * height / gravity)
                const duration = fallTime * (1 + 2 * restitution + 2 * restitution ** 2)
                const style = {
                    '--drop-height': `${height}em`,
                    '--release-angle': `${releaseAngle}deg`,
                    '--rest-angle': `${restAngle}deg`,
                    '--drop-duration': `${Math.round(duration * 1000)}ms`,
                } as CSSProperties

                return (
                    <span
                        key={index}
                        className={letter === '.' ? 'name-letter accent' : 'name-letter'}
                        style={style}
                    >
                        {letter}
                    </span>
                )
            })}
        </span>
    )
}

export default function Header() {
    return (
        <section className="intro" aria-labelledby="intro-title">
            <div className="intro-content">
                <p className="eyebrow"><span className="signal-dot" aria-hidden="true" /> HELLO, WORLD.</p>
                <h1 id="intro-title" aria-label="Jake Lipson">
                    <NameWord text="Jake" offset={0} />{' '}
                    <br className="desktop-break" />
                    <NameWord text="Lipson." offset={4} />
                </h1>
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
