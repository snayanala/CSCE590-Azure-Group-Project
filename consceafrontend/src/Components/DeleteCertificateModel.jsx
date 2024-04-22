import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import Select from 'react-select';
import axios from 'axios';

const ModifyCertificateModal = ({ showModify, handleCloseModify, certificateId }) => {
    const [certificate, setCertificate] = useState(null);
    const [certDate, setCertDate] = useState('');
    const [certExpiry, setCertExpiry] = useState('');

    const certOptions = [
        { value: 'Cert1', label: 'Certification 1' },
        { value: 'Cert2', label: 'Certification 2' },
        // Add more certificate options here
    ];

    // Fetch certificate details on modal open
    useEffect(() => {
        if (certificateId && showModify) {
            axios.get(`/api/certificates/${certificateId}`)
                .then(response => {
                    const data = response.data;
                    setCertificate(certOptions.find(option => option.value === data.title));
                    setCertDate(data.dateIssued);
                    setCertExpiry(data.expirationDate);
                })
                .catch(error => {
                    console.error('Failed to fetch certificate details:', error);
                    alert('Failed to load certificate details!');
                });
        }
    }, [certificateId, showModify]);

    const handleModifyCertificate = async () => {
        if (!certificate) {
            alert('Please select a certificate to modify.');
            return;
        }

        const postData = {
            title: certificate.value,
            dateIssued: certDate,
            expirationDate: certExpiry
        };

        try {
            await axios.put(`/api/certificates/${certificateId}`, postData);
            alert('Certificate modified successfully!');
            handleCloseModify(); // Close the modal after successful modification
        } catch (error) {
            console.error('Failed to modify certificate:', error);
            alert('Failed to modify certificate!');
        }
    };

    return (
        <Modal show={showModify} onHide={handleCloseModify}>
            <Modal.Header className="modalHead">
                <Modal.Title>Modify Certificate</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="modifycert">
                        <div className="formSegment">
                            <label htmlFor="certificate">Certificate</label>
                            <Select
                                options={certOptions}
                                value={certificate}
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
                <Button className="modalbtn" type="button" onClick={handleModifyCertificate}>
                    Modify Certificate
                </Button>
                <Button className="modalbtn" onClick={handleCloseModify}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ModifyCertificateModal;
