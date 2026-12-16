import '../css/NavBar.css';
import { Link } from "react-router-dom"

function NavBar() {
    return (
        <header>
            <nav className="navbar" aria-label="Primary navigation">
                <Link to='/resume-website' className="logo" aria-label="Kevin Nyquist home">
                    Kevin Nyquist
                </Link>

                <ul className="navMenu">
                    <li><Link to='/resume-website' className="navLink">Home</Link></li>
                    <li><Link to='/resume-website/projects' className="navLink">Projects</Link></li>
                    <li><Link to='/resume-website/extracurriculars' className="navLink">Extracurriculars</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default NavBar;