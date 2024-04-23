// CERTIFICATES PAGE
// PURPOSE: Display full catalogue of Certificates

import './Certificates.css'
import axios from "axios";
import { useEffect, useState } from 'react';

export default function Certificates() {

    const [certList, setCertList] = useState([]);

    const getCerts = () => {
        axios
            .get("https://conscea-backend.azurewebsites.net/CertInfo")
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
                            <td>{val.name}</td>
                            <td>{val.level}</td>
                            <td>{val.category}</td>
                        </tr>
                    )
                })}
            </table>
        </body>
    )
}
