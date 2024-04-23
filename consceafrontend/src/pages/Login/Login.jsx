// LOGIN PAGE
// PURPOSE: Landing page for app, used to login to specific user account

import './Login.css'
import axios from "axios";
import UserConstants from "../../Components/UserConstants";
import { useNavigate} from "react-router-dom";
import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';











export default function Login() {
  // Used to send this page to another page (Login -> Home)
  const navigate = useNavigate()


  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [show, setShow] = useState(false);
    
  const handleClose = () => {
    setOldPassword('');
    setNewPassword('');
    setShow(false);
  }
  const handleOldPasswordChange = (e) => {
    setOldPassword(e.target.value);
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value);
  };

  const handleSubmit = async () => {
    // Handle submission of old and new passwords
    const username = document.getElementById("username").value;
    const oPass = await passToSHA256Hex(oldPassword);
    const nPass = await passToSHA256Hex(newPassword);
    console.log('Username: ', username);
    console.log("Old Password:", oldPassword);
    console.log("New Password:", newPassword);
    axios.post("https://conscea-backend.azurewebsites.net/Account/ChangePass", {
        username: username,
        oldPassword: oPass,
        newPassword: nPass
    }).then((rsp) => {
        // Close the modal
        handleClose();
        alert(rsp.data);
    })




  };



  
  // handles customer login
  async function LoginUser() {
    
    // puts login form information into a const
    const form = document.getElementById("submitLogin")

    // Unsure @Burt?
    form.addEventListener("submit", (e) => {
      e.preventDefault()
    })

    // Handles logic for assigning entered username and password to a FormData object
    const formData = new FormData()
    const username = document.getElementById("username").value
    const password = await passToSHA256Hex((document.getElementById("password")).value)

    console.log("username: " + username )
    console.log("password: " + password)
    formData.append("username", username)
    formData.append("password", password)
    // TODO: Delete this, and handle logic below for checking login credentials
    // HOWEVER: May still need to use navigate("/App") at some point. unsure
  
    return await axios
      .post('https://conscea-backend.azurewebsites.net/Account/Login?username='.concat(username), password, {
        headers: {
        'content-type': 'application/json'
        }
      })
      .then((res) => {
        if (res.status === 200) {
          console.log(res)
          UserConstants.setLocalStorage("userId", res.data)
          //UserConstants.setLocalStorage("firstName", res.data.firstName)
          //UserConstants.setLocalStorage("lastName", res.data.lastName)
          console.log(UserConstants.getLocalStorage("userId", ""))
          return navigate("/App")

        } else {
            console.log(res.data)
            //alert(
                //"Invalid Username or Password."
              //)
            alert(res.data);
            return navigate("/");
          
        }
      })
      .catch((err) => {
        console.log(err)
        alert(err.response.data)
      })
  }


  // Usage: Pass plain-text password string to passToSHA256Hex and it will return a hexadecimal string that encodes the password hash.
  // Use the encoded hexstring as the password hash parameter on the Login endpoints
  
  // DO NOT TOUCH: Burt created hashing process for passwords
  async function hashPassword(pass) {                         //
    const unicodedPass = new TextEncoder().encode(pass)       //
    return await crypto.subtle.digest('SHA-256', unicodedPass)//
  }                                                           //
                                                              //
  async function passToSHA256Hex(password) {                  //
    return await hashPassword(password).then((hash) => {      //
      var digestBytes = new Uint8Array(hash)                  //
      var hex = ''                                            //
      for (let i=0; i < digestBytes.length; ++i) {            //
        var byteStr = digestBytes[i].toString(16)             //
        byteStr = byteStr.length === 1 ? '0' + byteStr : byteStr
        hex = hex + byteStr                                   //
      }                                                       //
      return hex                                              //
    });                                                       //
  // DO NOT TOUCH: Burt created hashing process for passwords

  }

  return (
    <main>
      <header>
        <div className="topbar">
          <h1 className="logo">Reazured</h1>
        </div>
        <div className="bottombar"></div>
      </header>

      <div className="content">
        <h1>Certificate Site Login</h1>

        <form id="submitLogin">
          <div className="logininputs">
            <div className="formSegment">
              <label> Username </label>
              <input id="username" autoComplete="email"></input>
            </div>
            <div className="formSegment">
              <label> Password </label>
              <input type="password" id="password" autoComplete="current-password"></input>
            </div>
          </div>
            <button
              className="logins"
              type="submit"
              id="submit_login"
              onClick={LoginUser}
              >
              Login
            </button>
        </form>
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Change Password</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form>
                  <Form.Group controlId="oldPassword">
                    <Form.Label>Old Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={oldPassword}
                        onChange={handleOldPasswordChange}
                    />
                </Form.Group>
                    <Form.Group controlId="newPassword">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                            type="password"
                            value={newPassword}
                            onChange={handleNewPasswordChange}
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    Submit
                </Button>
            </Modal.Footer>
        </Modal>
        
        <button className="logins" onClick={()=> {setShow(true);}}>
          Forgot Password?
        </button>
      </div>

        <footer>
          <div className="bottombar"></div>
          <div className="topbar"></div> 
        </footer>
        
    </main>
  )
}
