import JobExperience from '@/app/types/job'
import Link from 'next/link'
import Image from 'next/image'

export default function WorkCard({ job }: { job: JobExperience }) {
    if (job.hidden) return null

    return (
        <li className="career-item">
            <div className="career-date">
                <span className="career-dot" aria-hidden="true" />
                {job.start_date}<span className="date-separator" aria-hidden="true">—</span><span className={job.end_date === 'Present' ? 'current-date' : ''}>{job.end_date}</span>
            </div>
            <article className="career-card">
                <div className="career-heading">
                    <Image src={`/images/timeline_logos/${job.employer}.png`} width={170} height={34} alt={job.employer} className="employer-logo" />
                    {job.end_date === 'Present' && <span className="current-badge">Current role</span>}
                </div>
                <h3><Link href={`/jobs/${job.id}`}>{job.title}</Link></h3>
                <p className="career-location">{job.location}</p>
                <p className="career-description">{job.short_description}</p>
                <Link className="text-link" href={`/jobs/${job.id}`}>More about this role <span aria-hidden="true">→</span><span className="visually-hidden"> at {job.employer}</span></Link>
            </article>
        </li>
    )
}
