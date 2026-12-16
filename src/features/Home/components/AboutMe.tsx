import './AboutMe.css'
import photo from '../assets/prof-photo.jpeg'

function AboutMe() {
    return (
        <section className="bio-container">
            <div className="bio-copy">
                <p className="eyebrow">Associate Site Reliability Engineer · FinThrive</p>
                <h1>Using data to power decisions and drive a sustainable future</h1>
                <p className="bio-summary">
                    I'm Kevin, a University of Georgia graduate with an M.S. and B.S. in Computer Science. I'm an engineer driven by curiosity and a passion for solving complex, real-world problems through technology.    
                </p>
                <p className="bio-summary">
                    I build AI-powered workflows, data infrastructure, and analytics solutions that connect disparate systems and turn complex, evolving data into actionable insights. With experience across Microsoft Azure, Databricks, and production engineering, I focus on building reliable, interpretable systems that deliver measurable impact.
                </p>
                <p className="bio-summary">
                    I'm particularly interested in the intersection of AI, data, and infrastructure — exploring how emerging technologies can make systems smarter, operations more efficient, and technology more useful in the world around us.
                </p>
                <div className="hero-actions">
                    <a className="primary-action" href="/resume-website/projects">Explore my work</a>
                    <a className="secondary-action" href="https://github.com/kevin-nyquist" target="_blank" rel="noreferrer">GitHub</a>
                </div>
            </div>

            <div className="portrait-panel">
                <img className="prof-photo" src={photo} alt="Kevin Nyquist" />
                <div className="portrait-meta">
                    <span className="status-dot" aria-hidden="true"></span>
                    <span>Brooklyn, NY</span>
                </div>
            </div>
        </section>
    )
}

export default AboutMe;