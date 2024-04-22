import React, { useState } from 'react';
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Select from 'react-select';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addCertificate, updateCertificate, deleteCertificate } from '.services/apiService';

// Example of a data array that
// you might receive from an API
// data: Mock certificates employees have achieved
const data = [
    { certification: "AZ-900: A Guide to becoming a professional", id: "244322", certifcationDate: "06/24/2011", status:"Permanent", expiryDate:"12/31/2999"},
    { certification: "AZ-1400", id: "243352", certifcationDate: "11/13/2023", status:"Ok", expiryDate:"11/13/2024"},
    { certification: "AZ-2400", id: "345534", certifcationDate: "02/01/2024", status:"Ok", expiryDate:"02/01/2025"},
]

// certs: *improperly formatted* Mock list of all certificates
const certs = [
    { id: "23454", desc: "AZ-900: A Guide to becoming a professional" },
    { id: "24532", desc: "AZ-1400" },
    { id: "26421", desc: "AZ-2400" },
]

// Allows for certificates to be listed in a dropdown
// TODO: May have to change format w/ real data
const certOptions = certs.map((certInfo) => {
    return {
        value: certInfo.id,
        label: certInfo.desc,
    }
})

export default function Home() {
    // Used for displaying the 'Add New' modal
    const [showAdd, setShowAdd] = useState(false);

    // Used for displaying a 'Modify (a cert)' modal
    const [showModify, setShowModify] = useState(false);

    // Used for displaying a 'Delete (a cert)' modal
    const [showDelete, setShowDelete] = useState(false);

    // Used to load certification date for a specific certificate when 'Modify' is selected
    const [modDate, setModDate] = useState(new Date().toLocaleDateString());

    // Used to load expiry date for a specific certificate when 'Modify' is selected
    const [modExpiry, setModExpiry]  = useState(new Date().toLocaleDateString());

    // Used to load certification as default option for a specific certificate when 'Modify' is selected
    const [modDefaultOption, setModDefaultOption] = useState(0);

    // DO NOT TOUCH (unless adding or removing a state function)
    const handleCloseAdd = () => setShowAdd(false);         //
    const handleShowAdd = () => setShowAdd(true);           //
    const handleCloseModify = () => setShowModify(false);   //
    const handleShowModify = () => setShowModify(true);     //
    const handleCloseDelete = () => setShowDelete(false);   //
    const handleShowDelete = () => setShowDelete(true);     //
    // DO NOT TOUCH (unless adding or removing a state function)

    // Called when a 'Modify' modal is opened, calls all necessary state functions
    const modHandler = (date, exp, index) => {
        setModDefaultOption(index)
        setModDate(new Date(date).toISOString().slice(0,10))
        setModExpiry(new Date(exp).toISOString().slice(0,10))
        handleShowModify()
     }

    // Controller function to create a new certificate
    const createCertificate = (certification, certDate, certExpiry) => {
        // Add logic here to create a new certificate object using the values from the form elements
        // and add it to the `data` array
    }

    // Controller function to update an existing certificate
    const updateCertificate = (id, certDate, certExpiry) => {
        // Add logic here to update the certificate object in the `data` array with the ID `id`
        // using the values from the form elements
    }

    // Controller function to delete a certificate
    const deleteCertificate = (id) => {
        // Add logic here to remove the certificate object with the ID `id` from the `data` array
    }

    return (
        <>
        <main>
            <h1>Your Certifications</h1>

            <table>
                <tr>
                    <th>Certifications</th>
                    <th>Certified Date</th>
                    <th>Status</th>
                    <th>Expiry Date</th>
                </tr>
                {/* Maps data without need for modal */}
                {data.map((val, key) => {
                    return (
                        <tr key={key}>
                            <td>{val.certification}</td>
<td>{val.certifcationDate}</td>
                            <td>{val.status}</td>
                            <td>{val.expiryDate}</td>
                            {/* Button to open modal to modify a specific certificate */}
                            <td className="btns"><button onClick={() => modHandler(val.certifcationDate, val.expiryDate, key)} className="certCRUD">Modify</button></td>
                            {/* Button to open modal to delete a specific certificate */}
                            <td className="btns"><button onClick={() => deleteCertificate(val.id)} className="certCRUD">Delete</button></td>
                        </tr>
                    )
                })}
            </table>

            {/* Button to open modal to add a new certificate */}
            <button onClick={handleShowAdd} className="addnew">Add New</button>
            
        </main>

        {/* TODO: In all modals, you will have to add small logic to existing forms to link them to controllers */}

                {/* MODAL FOR ADDING A NEW CERTIFICATE */}
        <Modal show={showAdd} onHide={handleCloseAdd}>
            <Modal.Header className="modalHead">
                <Modal.Title className="modalHead">Add New Certificate</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <form>
                <div className="addnewcert">
                    <div className="formSegment">
                        <label for="certificate"> Certificate </label>
                        <Select options={certOptions} isSearchable id="certificate"></Select>
                    </div>
                    <div className="formSegment">
                        <label for="certDate"> Certifcate Date </label>
                        <input type="date" id="certDate"></input>
                    </div>
                    <div className="formSegment">
                        <label for="certExpiry"> Expiry Date </label>
                        <input type="date" id="certExpiry"></input>
                    </div>
                </div>
            </form>
            </Modal.Body>
            <Modal.Footer>
            <Button className="modalbtn" type="submit" id="submit_new_cert" onClick={() => createCertificate(certification, certDate, certExpiry)}>
                Add Certificate
            </Button>
            <Button className="modalbtn" onClick={handleCloseAdd}>
                Close
            </Button>
            </Modal.Footer>
        </Modal>

        {/* MODAL FOR MODIFYING A CERTIFICATE */}
        <Modal show={showModify} onHide={handleCloseModify}>
            <Modal.Header className="modalHead">
                <Modal.Title className="modalHead">Modify Certificate</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <form>
                <div className="modifycert">
                    <div className="formSegment">
                        <label for="certificate"> Certificate </label>
                        <Select options={certOptions} defaultValue={certOptions[modDefaultOption]} isSearchable id="certificate"></Select>
                    </div>
                    <div className="formSegment">
                        <label for="certDate"> Certifcate Date </label>
                        <input type="date" id="certDate" value={modDate} onChange={e => setModDate(e.target.value)}></input>
                    </div>
                    <div className="formSegment">
                        <label for="certExpiry"> Expiry Date </label>
                        <input type="date" id="certExpiry" value={modExpiry} onChange={e => setModExpiry(e.target.value)}></input>
                    </div>
                </div>
            </form>
            </Modal.Body>
            <Modal.Footer>
            <Button className="modalbtn" type="submit" id="submit_new_cert" onClick={() => updateCertificate(modDefaultOption, certDate, certExpiry)}>
                Modify Certificate
            </Button>
            <Button className="modalbtn" onClick={handleCloseModify}>
                Close
            </Button></Modal.Footer>
        </Modal>

        {/* MODAL FOR DELETING A CERTIFICATE */}
        <Modal show={showDelete} onHide={handleCloseDelete}>
            <Modal.Header className="modalHead">
                <Modal.Title className="modalHead">Delete Certificate</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <form>
                <div className="deletecert">
                    <div className="formSegment">
                        <label for="certificate"> Are you sure you want to <span>delete</span> this certificate? </label>
                    </div>
                </div>
            </form>
            </Modal.Body>
            <Modal.Footer>
            <Button className="delbtn" type="submit" id="delete_cert" onClick={handleCloseDelete}>
                Delete Certificate
            </Button>
            <Button className="modalbtn" onClick={handleCloseDelete}>
                Close
            </Button>
            </Modal.Footer>
        </Modal>

        </>
    )
}