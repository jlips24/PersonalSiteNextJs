import type { CSSProperties } from 'react'
import aboutMe from '@/about_me.json'

const profile = aboutMe.info.filter(item => item.response_type === 'text')

const links = [
    { label: 'Email', href: 'mailto:jake_lipson@yahoo.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jakelipson/' },
    { label: 'GitHub', href: 'https://github.com/jlips24' },
]

function formatValue(prompt: string, response: string) {
    if (prompt === 'interests') {
        const interests = response.slice(1, -1).split(', ')
        return `[${interests.map(interest => JSON.stringify(interest)).join(', ')}]`
    }

    return JSON.stringify(response)
}

export default function AboutMe() {
    return (
        <section className="terminal" aria-labelledby="about-heading" id="about">
            <h2 id="about-heading" className="visually-hidden">About Jake Lipson</h2>
            <div className="terminal-bar">
                <div className="terminal-lights" aria-hidden="true"><span /><span /><span /></div>
            </div>
            <div className="terminal-content">
                <p className="terminal-command terminal-info-command">
                    <span className="terminal-prompt" aria-hidden="true">❯</span>
                    <span className="terminal-input">Jake.info</span>
                    <span className="terminal-caret terminal-typing-caret" aria-hidden="true" />
                </p>
                <div className="terminal-output terminal-info-output">
                    <p className="terminal-punctuation" aria-hidden="true">{'{'}</p>
                    <dl className="profile-data">
                        {profile.map((item, index) => (
                            <div key={item.prompt} style={{ '--terminal-line': index + 1 } as CSSProperties}>
                                <dt>{JSON.stringify(item.prompt)}<span className="terminal-punctuation">: </span></dt>
                                <dd>
                                    {formatValue(item.prompt, String(item.response))}
                                    {index < profile.length - 1 && <span className="terminal-punctuation">,</span>}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <p className="terminal-punctuation" aria-hidden="true" style={{ '--terminal-line': profile.length + 1 } as CSSProperties}>{'}'}</p>
                </div>

                <p className="terminal-command terminal-links-command">
                    <span className="terminal-prompt" aria-hidden="true">❯</span>
                    <span className="terminal-input">Jake.links</span>
                    <span className="terminal-caret terminal-typing-caret" aria-hidden="true" />
                </p>
                <nav className="terminal-output terminal-links" aria-label="Profile links">
                    <span className="terminal-punctuation" aria-hidden="true">[</span>
                    {links.map((link, index) => (
                        <span className="terminal-link-value" key={link.label}>
                            <span className="terminal-punctuation" aria-hidden="true">&quot;</span>
                            <a href={link.href}>{link.label}</a>
                            <span className="terminal-punctuation" aria-hidden="true">&quot;{index < links.length - 1 ? ', ' : ''}</span>
                        </span>
                    ))}
                    <span className="terminal-punctuation" aria-hidden="true">]</span>
                </nav>

                <p className="terminal-command terminal-idle-command" aria-hidden="true">
                    <span className="terminal-prompt">❯</span>
                    <span className="terminal-caret terminal-idle-caret" />
                </p>
            </div>
        </section>
    )
}
