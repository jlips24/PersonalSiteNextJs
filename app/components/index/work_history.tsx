import WorkCard from './work_card'
import jobs from '@/jobs.json'

export default function WorkHistory() {
    return (
        <section className="experience-section" id="experience" aria-labelledby="experience-heading">
            <div className="section-heading">
                <div><p className="eyebrow">01 / CAREER</p><h2 id="experience-heading">Work experience</h2></div>
                <p className="section-note">A timeline of where I&apos;ve worked.</p>
            </div>
            <ol className="career-timeline">
                {jobs.filter(job => !job.hidden).map(job => <WorkCard job={job} key={job.id} />)}
            </ol>
        </section>
    )
}
