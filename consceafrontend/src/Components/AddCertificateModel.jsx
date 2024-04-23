import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import Select from 'react-select';
import axios from 'axios';

    function handleAddCertificate2(title, date, exp) {
        // Prepare the data to be sent to the backend
        const postData = {
            title: title,
            dateIssued: date,
            expirationDate: exp
        };
        console.log('Form handle add:');
        console.log(postData);

        try {
            // API call to backend to save the certificate
            axios.post('/api/certificates', postData);
            alert('Certificate added successfully!');
            handleCloseAdd(); // Close the modal after successful addition
        } catch (error) {
            console.error('Failed to add certificate:', error);
            alert('Failed to add certificate!');
        }
    };


const AddCertificateModal = ({ showAdd, handleCloseAdd }) => {
    const [certificate, setCertificate] = useState(null);
    const [certDate, setCertDate] = useState('');
    const [certExpiry, setCertExpiry] = useState('');

    const certOptions = [
        { value: 'Cert1', label: 'Certification 1' },
        { value: 'Cert2', label: 'Certification 2' },
        // Add more certificate options here
    ];

    const handleAddCertificate = () => {
        // Prepare the data to be sent to the backend
        const postData = {
            title: certificate?.value,
            dateIssued: certDate,
            expirationDate: certExpiry
        };
        console.log('Form handle add:');
        console.log(postData);

        try {
            // API call to backend to save the certificate
            axios.post('/api/certificates', postData);
            alert('Certificate added successfully!');
            handleCloseAdd(); // Close the modal after successful addition
        } catch (error) {
            console.error('Failed to add certificate:', error);
            alert('Failed to add certificate!');
        }
    };

    return (
        <Modal show={showAdd} onHide={handleCloseAdd}>
            <Modal.Header className="modalHead">
                <Modal.Title>Add New Certificate</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="addnewcert">
                        <div className="formSegment">
                            <label htmlFor="certificate">Certificate</label>
                            <Select
                                options={certOptions}
                                isSearchable
                                id="certificate"
                                onChange={setCertificate}
                            />
                        </div>
                        <div className="formSegment">
                            <label htmlFor="certDate">Certificate Date</label>
                            <input type="date" id="certDate" value={certDate} onChange={e => setCertDate(e.target.value)} />
                        </div>
                        <div className="formSegment">
                            <label htmlFor="certExpiry">Expiry Date</label>
                            <input type="date" id="certExpiry" value={certExpiry} onChange={e => setCertExpiry(e.target.value)} />
                        </div>
                    </div>
                </form>
            </Modal.Body>
            <Modal.Footer>
                <Button className="modalbtn" type="submit" onClick={()=>handleAddCertificate2(certificate?.value, certDate, certExpiry)}>
                    Add Certificate
                </Button>
                <Button className="modalbtn" onClick={handleCloseAdd}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddCertificateModal;
