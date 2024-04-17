// For 404 errors: link here
import { useEffect} from "react"
import { useNavigate } from "react-router-dom"
import './NoPage.css'

export default function NoPage() {

    const navigate = useNavigate()

    useEffect(() => {
        setTimeout(() => {
            navigate("/App/Home")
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