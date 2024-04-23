// 404 PAGE
// PURPOSE: For 404 errors: link here
// Hopefully this page is never seen, although Venkata may find it in thorough testing :D
import { useEffect} from "react"
import { useNavigate } from "react-router-dom"
import './NoPage.css'

export default function NoPage() {
    
    // Used to redirect user
    const navigate = useNavigate()

    // Redirects user back to Home page after 2 seconds
    useEffect(() => {
        setTimeout(() => {
            navigate("/App/")
        }, 2000)
    }, [])

    return (
        <body>
            <container class="content">
                <p>404 Error: Page not found</p>
                <p>Redirecting you to the Home Page...</p>
            </container>
        </body>
    )
}
