import './Nav.css'
import { Outlet, Link } from "react-router-dom";

function Nav() {
    return (
        <>
            <div className="topbar">
                <h1 className="logo">Reazured</h1>
            </div>
            
            <div className="bottombar">
            <ul>
                    <li>
                        <Link className="a" to="/App">Home</Link>
                    </li>
                    <li>
                        <Link className="a" to="/App/Dashboard">Dashboard</Link>
                    </li>
                    <li>
                        <Link className="a" to="/App/Certificates">Certificates</Link>
                    </li>
                    <li>
                        <Link className="a" to="/App/Profile">Profile</Link>
                    </li>
                </ul>
            </div>
            <Outlet />
        </>
    )
}

export default Nav