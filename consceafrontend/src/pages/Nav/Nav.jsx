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
                        <Link className="a" to="/">Home</Link>
                    </li>
                    <li>
                        <Link className="a" to="/Dashboard">Dashboard</Link>
                    </li>
                    <li>
                        <Link className="a" to="/Certificates">Certificates</Link>
                    </li>
                    <li>
                        <Link className="a" to="/Profile">Profile</Link>
                    </li>
                </ul>
            </div>
            <Outlet />
        </>
    )
}

export default Nav