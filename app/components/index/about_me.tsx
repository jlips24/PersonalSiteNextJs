import aboutMe from '@/about_me.json'

export default function AboutMe() {
    return (
        <section className="terminal" aria-labelledby="about-heading" id="about">
            <div className="terminal-bar">
                <div className="terminal-lights" aria-hidden="true"><span /><span /><span /></div>
                <h2 id="about-heading">about_me.json</h2>
                <span className="terminal-shell" aria-hidden="true">zsh</span>
            </div>
            <div className="terminal-content">
                <p className="terminal-command"><span aria-hidden="true">❯ </span> Jake.info<span className="terminal-caret" aria-hidden="true" /></p>
                <dl className="profile-data">
                    {aboutMe.info.filter((item) => item.response_type === 'text').map((item) => {
                        const response = String(item.response)
                        return (
                            <div key={item.prompt} className={item.prompt === 'interests' ? 'profile-interests' : ''}>
                                <dt>{item.prompt}</dt>
                                <dd>{item.prompt === 'interests'
                                    ? <ul className="interest-list">{response.slice(1,-1).split(', ').map((interest) => <li key={interest}>{interest}</li>)}</ul>
                                    : response}</dd>
                            </div>
                        )
                    })}
                </dl>
                <div className="terminal-links">
                    <span className="terminal-link-label">Jake.links</span>
                    <a href="mailto:jlips@bu.edu">Email <span aria-hidden="true">↗</span><span className="visually-hidden"> jlips@bu.edu</span></a>
                    <a href="https://www.linkedin.com/in/jakelipson/">LinkedIn <span aria-hidden="true">↗</span></a>
                    <a href="https://github.com/jlips24">GitHub <span aria-hidden="true">↗</span></a>
                </div>
            </div>
        </section>
    )
}
