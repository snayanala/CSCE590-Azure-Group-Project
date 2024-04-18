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
        })}
    }

    componentDidMount() {
        this.populateGrid()
        this.setState({ selectedOption: this.state.certOptions[0]})
    }

    showTools() {

        //Called when user modifies year entered into search bar
        const handleSearchChange = (e) => {
            this.setState({ year: e.target.value })
        }

        // Called when user modifies certificate selected in dropdown
        const handleOptionChange = (e) => {
            this.setState({ selectedOption: e })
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
                id="certSelect"
                options={this.state.certOptions}
                value={this.state.selectedOption}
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
        return(((numerator/denominator)*100).toFixed(0))
    }

    addIDs() {
        const finalRows = []
        let count = 0
        let status = ""
        if (this.state.selectedOption === this.state.certOptions[0]) {
            this.state.data.forEach(e => {
                // changes certification date string to Date object for manipulation
                var cDate = new Date(stringToDate(e.certDate, "mm/dd/yyyy", "/"))
                if (cDate.getFullYear() == this.state.year) {
                    status = "Certified"
                } else {
                    status = "Did not certify"
                }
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
                    status: status,
                    // Gets neatly formatted string version of certification date object
                    certDate: cDate.toLocaleDateString("en-US"),
                    // Gets date object a year after certification date, can be easily modified, then neatly formats it here \/
                    expDate: new Date(cDate.getFullYear() + 1, cDate.getMonth(), cDate.getDate()).toLocaleDateString("en-US")
                })
                
                count++
            })
        } else {
            this.state.data.forEach(e => {
                if (e.certification === this.state.selectedOption.label) {
                    // changes certification date string to Date object for manipulation
                var cDate = new Date(stringToDate(e.certDate, "mm/dd/yyyy", "/"))
                if (cDate.getFullYear() == this.state.year) {
                    status = "Certified"
                } else {
                    status = "Did not certify"
                }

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
                    expDate: new Date(cDate.getFullYear() + 1, cDate.getMonth(), cDate.getDate()).toLocaleDateString("en-US"),
                    status: status,
                })
                
                count++
            }
        })
        }
        

        // Recalculates adoption rate (except for on page load, that threw errors)
        if (finalRows.length > 0) {
            return [finalRows, this.calculateAdoption(finalRows)] 
        } else {
            return [finalRows, 0]
        }
    }

    formatTable() {
        
        const columns = [
            { field: 'name', headerName: 'Employee Name', width: 200, headerClassName: 'super-app-theme--header' },
            { field: 'role', headerName: 'Role', width: 175, headerClassName: 'super-app-theme--header' },
            { field: 'grade', headerName: 'Grade', headerClassName: 'super-app-theme--header' },
            { field: 'certName', headerName: 'Certificate Name', width: 350, headerClassName: 'super-app-theme--header' },
            { field: 'level', headerName: 'Level', headerClassName: 'super-app-theme--header'},
            { field: 'category', headerName: 'Category', headerClassName: 'super-app-theme--header'},
            { field: 'status', headerName: 'Status', width: 125, headerClassName: 'super-app-theme--header' },
            { field: 'certDate', headerName: 'Certification Date', width: 150, headerClassName: 'super-app-theme--header' },
            { field: 'expDate', headerName: 'Expiry Date', width: 125, headerClassName: 'super-app-theme--header' },
            { field: 'username', headerName: 'Username', width: 125, headerClassName: 'super-app-theme--header' },
            { field: 'email', headerName: 'Email', width: 200, headerClassName: 'super-app-theme--header'},
            { field: 'mobile', headerName: 'Mobile #', width:125, headerClassName: 'super-app-theme--header' },
        ]

        const customToolbar = () => {
            return (
                <GridToolbarContainer>
                    <GridCsvExportMenuItem />
                </GridToolbarContainer>
            )
        }

        // Returns refreshed rows, then new adoption rate for those rows
        const [newRows, adRate] = this.addIDs()
        if (this.state.adoptionRate !== adRate) {
            this.setState({ adoptionRate: adRate })
        }        

        return (
            <DataGrid
            rows={newRows}
            columns={columns}
            checkboxSelection
            disableColumnMenu={true}
            slots={{toolbar: customToolbar}}
            sx={{
                fontWeight: "bold",
                boxShadow: 10,
                border: 2,
                borderRadius: "35px",
                borderColor: '#0eaddc',
                '& .MuiDataGrid-cell:hover': {
                  color: '#0b75b0',
                },
                '& .super-app-theme--header': {
                    backgroundColor: '#0b75b0',
                    color:"white",
                    fontSize:"medium",
                  },
              }}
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

        await this.setState({ data: rawData, allEmps: eachEmp, selectedOption: this.state.certOptions[0] })

        console.log(this.state)
    }
}