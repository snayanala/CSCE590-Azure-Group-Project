import React, { useState } from "react";
import axios from "axios";
import Home from "./Home";
function ParentComponent() {
  /*
    console.log(API_URL='http://localhost:3000/App');
   */
    console.log(API_URL='https://conscea-backend.azurewebsites.net');
  const [certificates, setCertificates] = useState([]);

  // Function to handle adding a new certificate
  const addCertificate = async (certificate, date, expiry) => {
    try {
      const response = await axios.post(`${API_URL}/certinfo`, {
        certification: certificate,
        certifcationDate: date,
        expiryDate: expiry,
      });
      setCertificates([...certificates, response.data]);
    } catch (error) {
      console.error("Error adding certificate:", error);
    }
  };

  // Function to handle modifying a certificate
  const modifyCertificate = async (id, certificate, date, expiry) => {
    try {
      await axios.put(`${API_URL}/info/${id}`, {
        certification: certificate,
        certifcationDate: date,
        expiryDate: expiry,
      });
      const updatedCertificates = certificates.map((cert) =>
        cert.id === id ? { ...cert, certificate, date, expiry } : cert
      );
      setCertificates(updatedCertificates);
    } catch (error) {
      console.error("Error modifying certificate:", error);
    }
  };

  // Function to handle deleting a certificate
  const deleteCertificate = async (id) => {
    try {
      await axios.delete(`${API_URL}/certificates/${id}`);
      const updatedCertificates = certificates.filter((cert) => cert.id !== id);
      setCertificates(updatedCertificates);
    } catch (error) {
      console.error("Error deleting certificate:", error);
    }
  };

  return <Home certificates={certificates} addCertificate={addCertificate} modifyCertificate={modifyCertificate} deleteCertificate={deleteCertificate} />;
}

export default ParentComponent;
