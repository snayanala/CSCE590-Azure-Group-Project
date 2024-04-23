import React, { useState, useEffect } from 'react'
import axios from 'axios'

// This Component is used to test frontend -- backend communication
// we will not use

const Sieve = ( ) => {
    const [limit, setLimit] = useState([])

    useEffect(() => {
        axios.get('https://conscea-backend.azurewebsites.net/TrafficTesting/Sieve?limit=200')
            .then(response => { console.log(response.data); setLimit(response.data); })
            .catch(error => console.error('Error fetching users:', error))
    }, [])

    return (
        <div>
            {/* Display Sieve Test */}
          {limit}
        </div>
    )
}

export default Sieve
