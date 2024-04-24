import React, { useState, useEffect } from 'react';
import axios from "axios";
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Select from 'react-select';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import UserConstants from '../../Components/UserConstants';
import stringToDate from '../../Components/StringToDate';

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

    const [hasModExp, setHasModExp] = useState(true);

    // Used to load certId for deletion modal
    const [delId, setDelId] = useState();
    
    const [addCert, setAddCert] = useState('');
    const [addCertNewDate, setAddCertNewDate] = useState();

    // Used to load certification as default option for a specific certificate when 'Modify' is selected
    const [modDefaultOption, setModDefaultOption] = useState(0);

    // Used to load in the initial Certificates for logged in user
    const [userCertList, setUserCertList] = useState([]);

    // Used to load in all certificates
    const [certList, setCertList] = useState([]);

    // DO NOT TOUCH (unless adding or removing a state function)
    const handleCloseAdd = () => setShowAdd(false);         //
    const handleShowAdd = () => setShowAdd(true);           //
    const handleCloseModify = () => setShowModify(false);   //
    const handleShowModify = () => setShowModify(true);     //
    const handleCloseDelete = () => setShowDelete(false);   //
    const handleShowDelete = () => setShowDelete(true);     //
    // DO NOT TOUCH (unless adding or removing a state function)

    const userId = UserConstants.getLocalStorage('userId');
    // Called when a 'Modify' modal is opened, calls all necessary state functions
    const modHandler = (date, exp, index) => {
        setModDefaultOption(userCertList[index])
        setModDate(new Date(date).toISOString().slice(0,10))
        setModExpiry(new Date(exp).toISOString().slice(0,10))
        handleShowModify()
     }

    const delHandler = (idx) => {

        setDelId(userCertList[idx].id);
        handleShowDelete()
    }

    // Controller function to create a new certificate
    const createCertificate = (certification, certDate, certExpiry) => {
        console.log(certification)
        // Add logic here to create a new certificate object using the values from the form elements
        // and add it to the `data` array
        axios.post(`https://conscea-backend.azurewebsites.net/api/CertArchive/AddCertification?UserId=${userId}&CertId=${certification}&CertifiedDate=${certDate}`)
            .then(r=>{
                console.log(r);
                if (r.status!=200) {
                    handleCloseAdd();
                    alert(r.data);
                    return;
                }
                handleCloseAdd();
                getUserCerts();
            })
            .catch(res => {
                alert(res.response.data);
                console.log(res);
                handleCloseAdd();
            });
    }

    // Controller function to update an existing certificate
    const updateCertificate = (id, certDate, certExpiry) => {
        // Add logic here to update the certificate object in the `data` array with the ID `id`
        // using the values from the form elements
        var url = `https://conscea-backend.azurewebsites.net/api/CertArchive/UpdateCertification/${modDefaultOption.id}?CertifiedDate=${modDate}`
        if (hasModExp) {
            url = url.concat(`&ExpiryDate=${modExpiry}`);
        }
      console.log(url);
        axios
            .put(url)
            .then((res) => {
                console.log(res);
                if (res.status!=200) {
                    handleCloseModify();
                    alert(res.data);
                    return;
                }
                console.log(res.data);
                handleCloseModify();
                getUserCerts();
//              formatUCerts();
            })
            .catch((res) => {
                alert(res.response.data);
                console.log(res);
                handleCloseModify();
            })
    }

    // Controller function to delete a certificate
    const deleteCertificate = (fromFormItem) => {
        // Add logic here to remove the certificate object with the ID `id` from the `data` array

        axios
            .delete(`https://conscea-backend.azurewebsites.net/api/CertArchive/${delId}`)
            .then((res) => {
                console.log(res)
                if (res.status!=200) {
                    handleCloseDelete();
                    alert(res.data);
                    return;
                }
                handleCloseDelete();
                getUserCerts();
            })
            .catch((res) => {
                console.log(res);
                alert(res.response.data);
                handleCloseDelete();
            })
    }

    async function getCerts() {
        await axios
            .get("https://conscea-backend.azurewebsites.net/CertInfo")
            .then((response) => {
                setCertList(response.data)
            })
            .catch((error) => console.log(error))
    }

    function getUserCerts() {
        axios
            .get("https://conscea-backend.azurewebsites.net/api/CertArchive/"+userId)
            .then((response) => {
                console.log(response.data)
                for (let i = 0; i < response.data.length; ++i) {
                    let curr = response.data[i].certifiedDate;
                    response.data[i].certifiedDate = new Date(stringToDate(curr, "yyyy-mm-dd", "-")).toLocaleString("en-US").split(',')[0]
                    curr = response.data[i].expiryDate;
                    if (curr!=null) {
                        let tmp = new Date(stringToDate(curr, "yyyy-mm-dd", "-"));
                        if (Date.now() < tmp)
                            response.data[i].status = "Certified"
                        else
                            response.data[i].status = "Expired!"
                        response.data[i].expiryDate = tmp.toLocaleString("en-US").split(',')[0]
                    } else {
                        response.data[i].status = "Certified"
                    }
                }
                setUserCertList(response.data)
            })
            .catch((error) => console.log(error))
    }

    /*async function formatUCerts() {
        let count = 0
        const currentDate = Date.now()
        console.log("INSIDE FORMATUCERTS")
        userCertList.forEach(uCert => {
            // TODO: Fix displaying date as string AND fix status correction
            let tempCert = [...userCertList]
            tempCert[count].certifiedDate = new Date(stringToDate(uCert.certifiedDate, "yyyy-mm-dd", "-"));

            if (tempCert[count].expiryDate === null || tempCert[count].expiryDate === "Never") {
                tempCert[count].expiryDate = "Never"
            } else {
                tempCert[count].expiryDate = new Date(stringToDate(uCert.expiryDate, "yyyy-mm-dd", "-"));// new Date(uCert.expiryDate)
            }
            
            if (tempCert[count].expiryDate === "Never" || (tempCert[count].certifiedDate < currentDate && tempCert[count].expiryDate > currentDate)) {
                tempCert[count].status = "Certified"
                if (tempCert[count].expiryDate !== "Never") {
                    tempCert[count].expiryDate = tempCert[count].expiryDate.toLocaleDateString('en-US')
                }
            } else {
                tempCert[count].status = "Expired!"
            }

            tempCert[count].certifiedDate = tempCert[count].certifiedDate.toLocaleDateString('en-US')
            setUserCertList(tempCert)
            console.log(userCertList[count].certifiedDate)
            count++
        });
        setUserCertList(userCertList)

    }*/

    // renders certification catalogue upon navigation to page
    useEffect(() => {
        console.log("Effect!!")
        getUserCerts()
        getCerts()
    }, []);

    // Allows for certificates to be listed in a dropdown
    const certOptions = certList.map((certInfo) => {
        return {
            value: certInfo.id,
            label: certInfo.name,
        }
    })

    // console.log("OUTSIDE")
    // console.log(userCertList)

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
                {userCertList.map((val, key) => {
                    return (
                        <tr key={key}>
                            <td>{val.certId}</td>
                            <td>{val.certifiedDate}</td>
                            <td>{val.status}</td>
                            <td>{val.expiryDate}</td>
                            {/* Button to open modal to modify a specific certificate */}
                            <td className="btns"><button onClick={() => modHandler(val.certifiedDate, val.expiryDate, key)} className="certCRUD">Modify</button></td>
                            {/* Button to open modal to delete a specific certificate */}
                            <td className="btns"><button onClick={() => delHandler(key)} className="certCRUD">Delete</button></td>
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
                        <Select options={certOptions} isSearchable id="certificate" onChange={e=>setAddCert(e.value)}></Select>
                    </div>
                    <div className="formSegment">
                        <label for="certDate"> Certifcate Date </label>
                        <input type="date" id="certDate" onChange={e=>setAddCertNewDate(e.target.value)}></input>
                    </div>
                </div>
            </form>
            </Modal.Body>
            <Modal.Footer>
            <Button className="modalbtn" type="submit" id="submit_new_cert" onClick={() => createCertificate(addCert, addCertNewDate)}>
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
                        {/*<Select options={certOptions} defaultValue={certOptions[modDefaultOption]} isSearchable id="certificate"></Select>*/}
                        <p>{modDefaultOption.certId}</p>
                    </div>
                    <div className="formSegment">
                        <label for="certDate"> Certifcate Date </label>
                        <input type="date" id="certDate" value={modDate} onChange={e => setModDate(e.target.value)}></input>
                        <label for="certDate"> Expiration Date </label>
                        <input type="date" id="certDate" value={modExpiry} disabled={!hasModExp} onChange={e=>setModExpiry(e.target.value)}></input>
                        <label for="enableExpiry"> Has Expiry? </label>
                        <input type="checkbox" id="enableExpiry" checked={hasModExp} onChange={e=>setHasModExp(e.target.checked)}></input>
                    </div>
                </div>
            </form>
            </Modal.Body>
            <Modal.Footer>
            <Button className="modalbtn" type="submit" id="submit_new_cert" onClick={() => updateCertificate()}>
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
            <Button className="delbtn" type="submit" id="delete_cert" onClick={() => deleteCertificate()}>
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
