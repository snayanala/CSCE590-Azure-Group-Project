// CERTIFICATES PAGE
// PURPOSE: Display full catalogue of Certificates

import './Certificates.css'
import axios from "axios";
import { useEffect, useState } from 'react';
// Example of a data array that
// you might receive from an API
const data = [
    { certification: "AZ-900: A Guide to becoming a professional", expertise: "Fundamental", category:"Developer"},
    { certification: "AZ-1400", expertise: "Professional", category:"Architect"},
    { certification: "AZ-2400", expertise: "Professional", category:"Business"},
]

export default function Certificates() {

    const [certList, setCertList] = useState([]);

    const getCerts = () => {
        axios
            .get("http://localhost:5000/api/CertInfo")
            .then((response) => {
                setCertList(response.data)
            })
            .catch((error) => console.log(error))
    }

    // renders certification catalogue upon navigation to page
    useEffect(() => {
        getCerts();
    }, []);

    console.log(certList)

    return (
        <body>
            <h1>All Certificates</h1>

            <table>
                <tr>
                    <th>Certificate Name</th>
                    <th>Expertise</th>
                    <th>Category</th>
                </tr>
                {/* Maps the data without need for a loop */}
                {certList.map((val, key) => {
                    return (
                        <tr key={key}>
                            <td>{val.certification}</td>
                            <td>{val.expertise}</td>
                            <td>{val.category}</td>
                        </tr>
                    )
                })}
            </table>
        </body>
    )
}