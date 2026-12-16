import '../css/Projects.css'
import platform from '../features/Projects/assets/SitS_platform.jpeg'
import caPage from '../features/Projects/assets/Carbon_Analytics_Page.jpeg'
import data4GA from '../features/Projects/assets/data4GA.jpeg'
import spotify_platform from '../features/Projects/assets/Spotify_Analytics_Graph.jpeg'


function Projects() {
    return (
    <main className="projects-page">
        <div className="project-container">
            <div className="project-visual species-visual" aria-hidden="true">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="species-core">DNA</div>
            </div>
            <div className="description">
                <div className="project-kicker">Bioinformatics · Data engineering</div>
                <h2>Biodiversity &amp; Genomic Discovery Platform</h2>
                <p>
                    A Databricks platform in development to uncover genetically related organisms across
                    geographically distant environments. It combines NCBI Sequence Read Archive data,
                    sequencing workflows, and Bronze/Silver/Gold data layers to surface taxonomic and
                    genomic relationships through an AI-assisted discovery agent.
                </p>
                <div className="project-tags" aria-label="Technology stack">
                    <span>Databricks</span><span>Python</span><span>NCBI SRA</span><span>Bioinformatics</span><span>AI</span>
                </div>
                <a className="project-link" href="https://github.com/kevin-nyquist/similar-species" target="_blank" rel="noreferrer">
                    View project on GitHub <span aria-hidden="true">→</span>
                </a>
            </div>
        </div>
        <div className="project-container">
            <div className="proj-pic-data4ga">
                <img src={data4GA} alt="Environmental Justice Index" />
            </div>
            <div className="description">
                <div className="project-kicker">Full-stack analytics platform</div>
                <h2>Environmental Justice Index</h2>
                <p>
                    Contributed to environmental justice research through Science for Georgia by acquiring, cleaning, and structuring environmental and demographic datasets to support the development of the Environmental Justice (EJ) Index. Helped make complex public data more accessible and actionable, supporting efforts to identify environmental disparities and better understand the communities most affected by environmental risks.
                </p>
                <div className="project-tags" aria-label="Technology stack">
                    <span>Python</span><span>ArcGIS</span><span>R</span>
                </div>
                 <a className="project-link" href="https://github.com/kevin-nyquist/similar-species" target="_blank" rel="noreferrer">
                    View Science for Georgia Project <span aria-hidden="true">→</span>
                </a>
            </div>
        </div>
        <div className="project-container">
            <div className='proj-pic'>
                    <img src={caPage} alt="Carbon emissions analytics platform" />
            </div>
            <div className="description">
                <div className="project-kicker">Full-stack analytics platform</div>
                <h2>Carbon Emissions Analytics Platform</h2>
                <p>
                    As part of my graduate coursework, I led a group of 4 students in the full-stack
                    development of a comprehensive Carbon Analytics Platform. This Dockerized platform
                    helps companies visualize emissions data, identify improvement areas, and manage
                    client sustainability performance.
                </p>
                <div className="project-tags" aria-label="Technology stack">
                    <span>Python</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker</span><span>SQLAlchemy</span>
                </div>
                <a className="project-link" href="https://github.com/kevin-nyquist/DB_term_project" target="_blank" rel="noreferrer">
                    View project on GitHub <span aria-hidden="true">→</span>
                </a>
            </div>
        </div>
        <div className="project-container">
            <div className='proj-pic'>
                <img src={platform} alt="Environmental sensor platform" />
            </div>
            <div className="description">
                <div className="project-kicker">IoT · Environmental sensing</div>
                <h2>In-Situ Environmental Sensor Platform</h2>
                <p>
                    An NSF-funded remote sensing system designed to collect and store environmental data
                    without external power or network connections. I prototyped rugged hardware, developed
                    software safeguards, and built failure logging that successfully diagnosed battery damage
                    during field deployment.
                </p>
                <div className="project-tags" aria-label="Technology stack">
                    <span>Rapid prototyping</span><span>Embedded systems</span><span>Field research</span><span>Data logging</span>
                </div>
            </div>
        </div>
        <div className="project-container">
            <div className='proj-pic'>
                <img src={spotify_platform} alt="Spotify popularity analytics dashboard" />
            </div>
            <div className="description">
                <div className="project-kicker">Machine learning · Data science</div>
                <h2>Spotify Song Popularity Analytics</h2>
                <p>
                    Built a Spotify Web API dataset and trained SVM and Random Forest models to analyze
                    relationships between song attributes and popularity. Iterative tuning, cross-validation,
                    feature selection, and enhanced data quality improved model accuracy by 26%.
                </p>
                <div className="project-tags" aria-label="Technology stack">
                    <span>Python</span><span>Scikit-learn</span><span>Pandas</span><span>NumPy</span><span>Matplotlib</span>
                </div>
            </div>
        </div>
    </main>
    )
}

export default Projects