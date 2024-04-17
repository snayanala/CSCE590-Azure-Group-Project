import './Dashboard.css'
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DataGrid, GridToolbarContainer, GridCsvExportMenuItem } from '@mui/x-data-grid';
import Select from 'react-select'

// Example of a data array that
// you might receive from an API
const data = [
    { employeeId: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", userType:"Admin", username:"RonakSa"},
    { employeeId: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", userType:"User", username:"VenkataAc"},
]

const certs = [
    { id: "*", desc: "All"},
    { id: "23454", desc: "AZ-900: A Guide to becoming a professional" },
    { id: "24532", desc: "AZ-1400" },
    { id: "26421", desc: "AZ-2400" },
]

const certOptions = certs.map((certInfo) => {
    return {
        value: certInfo.id,
        label: certInfo.desc,
    }
})

function ShowTools() {

    const [searchParams, setSearchParams] = useSearchParams({ n: 2024})
    const year = searchParams.get("n")

    const [selectedOption, setSelectedOption] = useState(certOptions[0]);
    const [adoptionRate, setAdoptionRate] = useState(100);

    function updateOption(e) {
        console.log(e)
        setSelectedOption(e.target)
        calculateAdoption()
    }

    return (
        <div className='tools'>
            <em className='toolLabel'>Year:</em>
            <input
            type="number"
            className='year'
            value={year}
            onChange={e => setSearchParams({ n: e.target.value})}
            />

            <em className='toolLabel'>Certificate:</em>
            <Select
            className="certSelect"
            options={certOptions}
            value={selectedOption}
            onChange={e => updateOption(e)}
            ></Select>

            <em className='toolLabel'>Adoption Rate: {adoptionRate}%</em>
        </div>
    )
}

function calculateAdoption(data) {
    //TODO SET ADOPTION RATE AT:
    // PAGE LOAD
    // CHANGE YEAR (setSearchParams)
    // CHANGE CERT (updateOption)
}

function CustomToolbar() {
    return (
        <GridToolbarContainer>
            <GridCsvExportMenuItem />
        </GridToolbarContainer>
    )
}

function formatTable() {
    
    const columns = [
        { field: 'name', headerName: 'Employee Name', width: 200 },
        { field: 'role', headerName: 'Role', width: 150 },
        { field: 'grade', headerName: 'Grade' },
        { field: 'certName', headerName: 'Certificate Name', width: 300 },
        { field: 'certDate', headerName: 'Certification Date', width: 125 },
        { field: 'expDate', headerName: 'Expiry Date', width: 125 },
        { field: 'userType', headerName: 'User Type' },
        { field: 'username', headerName: 'Username', width: 125 },
        { field: 'email', headerName: 'Email', width: 200},
        { field: 'mobile', headerName: 'Mobile #' },
      ]

    const addIDs = (data) => {
        const rows = []
        let count = 0
        data.forEach(e => {
            rows.push({
                id: count,
                name: e.fName + " " +e.lName,
                email: e.email,
                mobile: e.mobile,
                role: e.role,
                grade: e.grade,
                userType: e.userType,
                username: e.username
            })
            count++
        })

        return(rows)
    }

    return (
        <DataGrid
        
        rows={addIDs(data)}
        columns={columns}
        checkboxSelection
        slots={{toolbar: CustomToolbar}}
        />
    )

}
  

export default function Dashboard() {
    return (
        <main>
            <h1>Dashboard</h1>
            {ShowTools()}
            {formatTable()}
        </main>
    )

}
