// DASHBOARD PAGE
// PURPOSE: Display user's profile information
import './Dashboard.css'
import React, { Component } from 'react';
import axios from "axios";
import { DataGrid, GridToolbarContainer, GridCsvExportMenuItem } from '@mui/x-data-grid';
import Select from 'react-select'
import stringToDate from '../../Components/StringToDate';



export default class Dashboard extends Component {

    // can't say I 100% understand the logic but its the constructor for when this page is initially loaded
    constructor(props) {
        super(props)
        
        // Mock cert data
        // IMPORTANT: NEED TO HAVE { id: "*", desc: "All"} AS FIRST CERT OPTION NO MATTER WHAT (may have to insert it into g)
        //  This allows page to load in with all the certificates as default value
        /*this.certs = [
            { id: "*", desc: "All"},
            { id: "23454", desc: "AZ-900: A Guide to becoming a professional" },
            { id: "24532", desc: "AZ-1400" },
            { id: "26421", desc: "AZ-2400" },
        ]*/

        this.certs = [{ id: "*", desc: "All"}]
        


        // Sets default states for all 'state' variables (meaning they are reactive)
        this.state = { year:2024, adoptionRate:0, data: [], certOptions: {value: '*', label: 'All'} };

        axios.get('https://conscea-backend.azurewebsites.net/CertInfo').then((rsp) => {
          if (rsp.status!=200) {
            console.log(rsp)
            return;
          }
          rsp.data.forEach((entry) => {
            this.certs.push({
              id: entry.id,
              desc: entry.name
            });
            this.setState({certOptions: this.certs.map((certInfo) => {return {value:certInfo.id, label:certInfo.desc}})})
          });
        })
    }

    // I do not understand this thing
    // It works like this so maybe don't touch it?
    // It DOES need to call populateGrid I know that
    // Could be replaced by useEffect I think but don't really understand that either
    // Seems like it initializes component before mounting? Idk for sure, but from what I gather,
    // it populates the chart (populateGrid call) and then sets the default filter, certOptions[0] which is "All"
    componentDidMount() {
        this.populateGrid()
        this.setState({ selectedOption: this.state.certOptions[0]})
    }

    // Used to load Year, Certificate Select, and Adoption Rate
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
                {/* Year entry and its label */}
                <em className='toolLabel'>Year:</em>
                <input
                type="number"
                className='year'
                value={this.state.year}
                onChange={e => handleSearchChange(e)}
                />

                {/* Sort by certificate selection & its label */}
                <em className='toolLabel'>Certificate:</em>
                <Select
                className="certSelect"
                id="certSelect"
                options={this.state.certOptions}
                value={this.state.selectedOption}
                onChange={e => handleOptionChange(e)}
                ></Select>

                {/* Displays live adoption rate sorting through currently displayed cert statuses */}
                <em className='toolLabel'>Adoption Rate: {this.state.adoptionRate}%</em>
            </div>
        )
    }

    // Tool function used to calculate the new adoption rate
    calculateAdoption(tempRows) {
        let numerator = 0
        let denominator = 0
        tempRows.forEach(e => {
            if (e.certDate === null || e.certDate === "N/A") {  // Adoption rate should leave out those who never earned it.
                return;
            }
            if (e.certDate.substr(e.certDate.length - 4) === this.state.year.toString()) {
                numerator++
            }
            denominator++
        })
        return(((numerator/denominator)*100).toFixed(0))
    }

    // Performs many calculations, called whenever a year/certification tool value is changed
    // Adds IDs to the rows of data so they can be mapped properly
    addIDs() {
        const finalRows = []
        let count = 0
        let status = ""
        // IF the current selection is "All" certificates
        if (this.state.selectedOption === this.state.certOptions[0]) {
            this.state.data.forEach(e => {
                // changes certification date string to Date object for manipulation

                // changes certification date string to Date object for manipulation
                var cDate = e.certDate == null ? null : new Date(stringToDate(e.certDate, "yyyy-mm-dd", "-"))

                // Decides status of this employee/cert combo
                if (cDate == null) {
                    status = "No certification"
                } else if (cDate.getFullYear() == this.state.year) {
                    status = "Certified"
                } else {
                    status = "Did not certify"
                }
/*                // Decides status of this employee/cert combo
                if (cDate.getFullYear() == this.state.year) {
                    status = "Certified"
                } else {
                    status = "Did not certify"
                }*/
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
                    certName: e.certificationName,
                    status: status,
                    // Gets neatly formatted string version of certification date object
                    certDate: cDate == null ? "N/A" : cDate.toLocaleDateString("en-US"),
                    // Gets date object a year after certification date, can be easily modified, then neatly formats it here \/
                    expDate: cDate == null ? "N/A" : new Date(cDate.getFullYear() + 1, cDate.getMonth(), cDate.getDate()).toLocaleDateString("en-US")
                })
                
                count++
            })
            // The selected certificate is a specific ONE, not 'All'
        } else {
            this.state.data.forEach(e => {
                // Filters just the data for specified certificate
                if (e.certification === this.state.selectedOption.value) {

                    // changes certification date string to Date object for manipulation
                    var cDate = e.certDate == null ? null : new Date(stringToDate(e.certDate, "yyyy-mm-dd", "-"))

                    // Decides status of this employee/cert combo
                    if (cDate == null) {
                        status = "No certification"
                    } else if (cDate.getFullYear() == this.state.year) {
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
                        certName: e.certificationName,
                        // Gets neatly formatted string version of certification date object
                        certDate: cDate == null ? "N/A" : cDate.toLocaleDateString("en-US"),
                        // Gets date object a year after certification date, can be easily modified, then neatly formats it here \/
                        expDate: cDate === null ? "N/A" : new Date(cDate.getFullYear() + 1, cDate.getMonth(), cDate.getDate()).toLocaleDateString("en-US"),
                        status: status,
                    })
                
                    // Used for adding the IDs to rows (only needed for mapping)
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
        
        // DO NOT TOUCH (unless we want to change content/order of datagrid columns)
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

        // Displays only "Download to CSV  (Excel)" button
        // DO NOT TOUCH (unless styling)
        const customToolbar = () => {
            return (
                <GridToolbarContainer>
                    <GridCsvExportMenuItem />
                </GridToolbarContainer>
            )
        }

        // Returns refreshed rows, then new adoption rate for those rows
        const [newRows, adRate] = this.addIDs()
        // If the adoption rate is new, update it
        if (this.state.adoptionRate !== adRate) {
            this.setState({ adoptionRate: adRate })
        }        

        return (
            <DataGrid
            rows={newRows}
            columns={columns}
            checkboxSelection // could remove this, idk the purpose
            disableColumnMenu={true} // looks ugly, can reenable for slightly more functionality if we want
            slots={{toolbar: customToolbar}} // Displays our custom 'Download as CSV'-only toolber
            sx={{   // Styling, welcome to enhance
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
  
    // I do not fully understand the rules of render but I know it is what is being displayed
    render() {

        return (
            <main>
                <h1>Dashboard</h1>
                {/* Our year/select cert/adoption rate tools */}
                {this.showTools()}  
                {/* Displays DataGrid and its toolbar (Download as CSV) */}
                {this.formatTable()}
            </main>
        )
    }

    // Called upon page load and refresh
    // THIS (I believe) is where controllers will be called
    async populateGrid() {

        // Example of a data array that
        // you might receive from an API
        // IMPORTANT: THIS IS HOW WE SHOULD FORMAT DATA TO COME IN FROM THE BACKEND
        // IT IS PERFECT LIKE THIS
        // NEED EVERY CERTIFICATE (NO MATTER THE STATUS (CERTIFIED, EXPIRED, NONE)) LINKED TO EVERY EMPLOYEE
        /*const rawData = [
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-900: A Guide to becoming a professional", level:"Foundation", category:"Developer", certDate: "10/13/2023"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-900: A Guide to becoming a professional", level:"Foundation", category:"Developer", certDate: "02/1/2024"},
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-1400", level:"Advanced", category:"Developer", certDate: "01/6/2022"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-1400", level:"Advanced", category:"Developer", certDate: "11/19/2023"},
            { id: 1323, fName: "Ronak", lName: "Sanghavi", email:"ronsang@email.com", mobile:"8031234567", role:"Solutions Architect", grade:"F", username:"RonakSa", certification: "AZ-2400", level:"Advanced", category:"Architect", certDate: "01/22/2024"},
            { id: 4875, fName: "Venkata", lName: "Achanti", email:"venkach@email.com", mobile:"1233498431", role:"Vice President", grade:"C", username:"VenkataAc", certification: "AZ-2400", level:"Advanced", category:"Architect", certDate: "04/12/2024"},
        ]
        const rawData = [];
  


        // Sets some states for page based on imported data
        await this.setState({ data: rawData, selectedOption: this.state.certOptions[0] })
        */
        axios.get('https://conscea-backend.azurewebsites.net/api/CertArchive/All').then(rsp => {
          if (rsp.status!=200) {
            this.setState({data:[], selectedOption: this.state.certOptions[0]})
            return;
          }
          this.setState({data: rsp.data, selectedOption: this.state.certOptions[0]})
        });
        
    }
}
