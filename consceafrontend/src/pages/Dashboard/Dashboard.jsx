import './Dashboard.css'
import React, { Component } from 'react';
import { DataGrid, GridToolbarContainer, GridCsvExportMenuItem } from '@mui/x-data-grid';
import Select from 'react-select'
import stringToDate from '../../Components/StringToDate';

export default class Dashboard extends Component {

    constructor(props) {
        super(props)
        this.certs = [
            { id: "*", desc: "All"},
            { id: "23454", desc: "AZ-900: A Guide to becoming a professional" },
            { id: "24532", desc: "AZ-1400" },
            { id: "26421", desc: "AZ-2400" },
        ]
        this.state = { year:2024, adoptionRate:0, allEmps: [], data: [], certOptions:
            this.certs.map((certInfo) => {
            return {
                value: certInfo.id,
                label: certInfo.desc,
            }
        }), selectedOption:0 }
    }

    componentDidMount() {
        this.populateGrid()
    }

    showTools() {

        //Called when user modifies year entered into search bar
        const setYear = (e) => this.setState({ year: e.target.value })
        const handleSearchChange = (e) => {
            console.log(e)
            setYear(e)
            this.addIDs()
        }

        // Called when user modifies certificate selected in dropdown
        const setSelectedOption = (e) => this.setState({ selectedOption: e.target })
        const handleOptionChange = (e) => {
            console.log(e)
            setSelectedOption(e)
            this.addIDs()
        }

        return (
            <div className='tools'>
                <em className='toolLabel'>Year:</em>
                <input
                type="number"
                className='year'
                value={this.state.year}
                onChange={e => handleSearchChange(e)}
                />

                <em className='toolLabel'>Certificate:</em>
                <Select
                className="certSelect"
                options={this.certOptions}
                onChange={e => handleOptionChange(e)}
                ></Select>

                <em className='toolLabel'>Adoption Rate: {this.state.adoptionRate}%</em>
            </div>
        )
    }

    calculateAdoption(tempRows) {
        let numerator = 0
        let denominator = 0
        tempRows.forEach(e => {
            if (e.certDate.substr(e.certDate.length - 4) === this.state.year.toString()) {
                numerator++
            }
            denominator++
        })
        return(numerator/denominator)
        // this.setState({ adoptionRate: numerator/denominator})
    }

    addIDs() {
        // const tempRows = []
        const finalRows = []
        let count = 0
        
        this.state.data.forEach(e => {
            // changes certification date string to Date object for manipulation
            var cDate = new Date(stringToDate(e.certDate, "mm/dd/yyyy", "/"))

            // TODO:
            // 1. CHECK FOR SELECTEDOPTION
            // 2A. IF ALL, DO NOT FILTER BY CERT (all certs AND non certs)
            // 2B. ELSE, FIRST FILTER BY CERT (only one listing per person)
            // 3. CHECK CERT STATUS (if cDate year == this.state.year)

            // prep data for datagrid
            finalRows.push({
                id: count,
                name: e.fName + " " +e.lName,
                email: e.email,
                mobile: e.mobile,
                role: e.role,
                grade: e.grade,
                level: e.level,
                category: e.category,
                username: e.username,
                certName: e.certification,
                // Gets neatly formatted string version of certification date object
                certDate: cDate.toLocaleDateString("en-US"),
                // Gets date object a year after certification date, can be easily modified, then neatly formats it here \/
                expDate: new Date(cDate.getFullYear() + 1, cDate.getMonth(), cDate.getDate()).toLocaleDateString("en-US")
            })
            
            count++
        })

        // Recalculated adoption rate
        const newAR = this.calculateAdoption(finalRows)

        // TODO: Find a way to update AR ^
        // this.setState({ adoptionRate: newAR*100 })

        return finalRows
    }

    formatTable() {
        
        const columns = [
            { field: 'name', headerName: 'Employee Name', width: 200 },
            { field: 'role', headerName: 'Role', width: 150 },
            { field: 'grade', headerName: 'Grade' },
            { field: 'certName', headerName: 'Certificate Name', width: 350 },
            { field: 'level', headerName: 'Level'},
            { field: 'category', headerName: 'Category'},
            { field: 'certDate', headerName: 'Certification Date', width: 125 },
            { field: 'expDate', headerName: 'Expiry Date', width: 125 },
            { field: 'username', headerName: 'Username', width: 125 },
            { field: 'email', headerName: 'Email', width: 200},
            { field: 'mobile', headerName: 'Mobile #' },
        ]

        const customToolbar = () => {
            return (
                <GridToolbarContainer>
                    <GridCsvExportMenuItem />
                </GridToolbarContainer>
            )
        }

        return (
            <DataGrid
            rows={this.addIDs()}
            columns={columns}
            checkboxSelection
            slots={{toolbar: customToolbar}}
            />
        )
    }
  
    render() {

        return (
            <main>
                <h1>Dashboard</h1>
                {this.showTools()}
                {this.formatTable()}
            </main>
        )
    }

    async populateGrid() {
        // Example of a data array that
        // you might receive from an API
        const rawData = [
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-900: A Guide to becoming a professional", level:"Foundation", category:"Developer", certDate: "10/13/2023"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-900: A Guide to becoming a professional", level:"Foundation", category:"Developer", certDate: "02/1/2024"},
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-1400", level:"Advanced", category:"Developer", certDate: "01/6/2022"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-1400", level:"Advanced", category:"Developer", certDate: "11/19/2023"},
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-2400", level:"Advanced", category:"Architect", certDate: "01/22/2024"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-2400", level:"Advanced", category:"Architect", certDate: "04/12/2024"},
        ]

        const eachEmp = []
        rawData.forEach(e => {
            if (!eachEmp.includes(e.id)) {
                eachEmp.push(e.id)
            }
        })

        await this.setState({ data: rawData, allEmps: eachEmp })
        // await this.setState({ certOptions: 
            
        // })

        await this.setState({ selectedOption: this.state.certOptions[0]})

        console.log(this.state)
    }
}