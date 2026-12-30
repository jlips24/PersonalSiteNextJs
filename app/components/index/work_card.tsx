import JobExperience from '@/app/types/job'
import Link from 'next/link'
import Image from 'next/image'

function shortDate(date: string) {
    return date.replace(/^([A-Za-z]{3})[A-Za-z]*,?\s+(\d{4})$/, '$1 $2')
}

export default function WorkCard({ job }: { job: JobExperience }) {
    if (job.hidden) return null

    return (
        <li className="career-item">
            <div className="career-date">
                <span className="career-dot" aria-hidden="true" />
                <span>{shortDate(job.start_date)}</span>
                <span className="date-separator">–</span>
                <span className={job.end_date === 'Present' ? 'current-date' : ''}>{shortDate(job.end_date)}</span>
            </div>
            <Link className="career-card" href={`/jobs/${job.id}`} aria-label={`${job.title} at ${job.employer}`}>
                <div className="career-heading">
                    <Image src={`/images/timeline_logos/${job.employer}.png`} width={170} height={34} alt={job.employer} className="employer-logo" />
                    {job.end_date === 'Present' && <span className="current-badge">Current role</span>}
                </div>
                <h3>{job.title}</h3>
                <p className="career-location">{job.location}</p>
                <p className="career-description">{job.short_description}</p>
                <span className="career-card-cta" aria-hidden="true">More about this role <span>→</span></span>
            </Link>
        </li>
    )
}
