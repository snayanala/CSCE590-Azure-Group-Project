import React, { useState } from 'react';
import { Modal, Button, Select } from 'react-bootstrap'; // Assuming you're using react-bootstrap

const CertificateModal = ({ mode, certOptions, onSubmit, onClose }) => {
  const [certificate, setCertificate] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certExpiry, setCertExpiry] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ certificate, certDate, certExpiry });
  };

  const handleCertificateChange = (selectedOption) => {
    setCertificate(selectedOption.value);
  };

  const handleCertDateChange = (event) => {
    setCertDate(event.target.value);
  };

  const handleCertExpiryChange = (event) => {
    setCertExpiry(event.target.value);
  };

  return (
    <Modal show={true} onHide={onClose}>
      <Modal.Header>
        <Modal.Title>{mode} Certificate</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <div className="formSegment">
            <label htmlFor="certificate"> Certificate </label>
            <Select options={certOptions} isSearchable id="certificate" onChange={handleCertificateChange} />
          </div>
          <div className="formSegment">
            <label htmlFor="certDate"> Certificate Date </label>
            <input type="date" id="certDate" onChange={handleCertDateChange} />
          </div>
          <div className="formSegment">
            <label htmlFor="certExpiry"> Expiry Date </label>
            <input type="date" id="certExpiry" onChange={handleCertExpiryChange} />
          </div>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button type="submit" onClick={handleSubmit}>
          {mode} Certificate
        </Button>
        <Button onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CertificateModal;