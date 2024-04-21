import React, { useEffect, useState } from 'react';
import './Home.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Select from 'react-select'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default function Home() {
    const [certificates, setCertificates] = useState([]);
    const [certOptions, setCertOptions] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [showModify, setShowModify] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [modDate, setModDate] = useState(new Date().toLocaleDateString());
    const [modExpiry, setModExpiry] = useState(new Date().toLocaleDateString());
    const [modDefaultOption, setModDefaultOption] = useState(0); 

    const handleCloseAdd = () => setShowAdd(false);         
    const handleShowAdd = () => setShowAdd(true);           
    const handleCloseModify = () => setShowModify(false);   
    const handleShowModify = () => setShowModify(true);     
    const handleCloseDelete = () => setShowDelete(false);   
    const handleShowDelete = () => setShowDelete(true);     

    const modHandler = (date, exp, index) => {
        setModDefaultOption(index)
        setModDate(new Date(date).toISOString().slice(0,10))
        setModExpiry(new Date(exp).toISOString().slice(0,10))
        handleShowModify()
     }

    useEffect(() => {
        fetch('/api/certificates')
            .then(response => response.json())
            .then(data => {
                setCertificates(data);
                setCertOptions(data.map(cert => ({ value: cert.id, label: cert.desc })));
            });
    }, []);

    const addCertificate = (certificate) => {
        fetch('/api/certificates', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(certificate),
        })
        .then(response => response.json())
        .then(data => setCertificates(prevCertificates => [...prevCertificates, data]));
    };

    const modifyCertificate = (id, updatedCertificate) => {
        fetch(`/api/certificates/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedCertificate),
        })
        .then(response => response.json())
        .then(data => setCertificates(prevCertificates => prevCertificates.map(cert => cert.id === id ? data : cert)));
    };

    const deleteCertificate = (id) => {
        fetch(`/api/certificates/${id}`, {
            method: 'DELETE',
        })
        .then(() => setCertificates(prevCertificates => prevCertificates.filter(cert => cert.id !== id)));
    };


}