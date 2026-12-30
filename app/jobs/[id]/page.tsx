import jobs from '@/jobs.json'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

type JobPageProps = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
    return jobs.filter(job => !job.hidden).map(job => ({ id: String(job.id) }))
}

async function getJob(params: JobPageProps['params']) {
    const { id } = await params
    return jobs.find(job => !job.hidden && String(job.id) === id)
}

export async function generateMetadata({ params }: JobPageProps) {
    const job = await getJob(params)
    return job ? {
        title: `${job.title} at ${job.employer} | Jake Lipson`,
        description: job.short_description,
    } : {}
}

export default async function Job({ params }: JobPageProps) {
    const job = await getJob(params)
    if (!job) notFound()

    return (
        <main className="site-shell job-page" id="main-content">
            <Link className="text-link back-link" href="/#experience">
                <span aria-hidden="true">←</span> All experience
            </Link>
            <article aria-labelledby="job-title">
                <div className="job-header">
                    <div className="job-header-text">
                        <p className="eyebrow">WORK EXPERIENCE / {job.employer}</p>
                        <h1 id="job-title">{job.title}<span className="accent">.</span></h1>
                        <p className="job-employer">{job.employer}</p>
                        <div className="job-meta">
                            <span>{job.start_date} — {job.end_date}</span>
                            <span>{job.location}</span>
                        </div>
                    </div>
                    <Image
                        src={`/images/job_headers/${job.employer}.jpg`}
                        width={1200}
                        height={630}
                        sizes="(max-width: 760px) 90vw, 40vw"
                        className="job-image"
                        alt={`${job.employer} header`}
                    />
                </div>
                <div className="job-body">
                    <section aria-labelledby="contributions">
                        <p className="job-description">{job.short_description}</p>
                        <h2 id="contributions">Contributions</h2>
                        <ul className="contribution-list">
                            {job.bullet_points.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </section>
                    {job.links.length > 0 && (
                        <aside className="job-links" aria-labelledby="related-heading">
                            <h2 id="related-heading">External links</h2>
                            <ul>
                                {job.links.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.url}>
                                            {link.title} <span aria-hidden="true">↗</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}
                </div>
            </article>
        </main>
    )
}