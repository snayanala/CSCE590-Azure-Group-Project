// LOGIN PAGE
// PURPOSE: Landing page for app, used to login to specific user account

import './Login.css'
import axios from "axios";
import UserConstants from "../../Components/UserConstants";
import { useNavigate} from "react-router-dom";

export default function Login() {
  // Used to send this page to another page (Login -> Home)
  const navigate = useNavigate()
  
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
  
    axios
      .post('http://localhost:5000/Account/Login?username='.concat(username), password, {
        headers: {
        // 'application/json' is the modern content-type for JSON, but some
        // older servers may use 'text/json'.
        // See: http://bit.ly/text-json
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
          alert(res.data)
        }
      })
      .catch((err) => {
        console.log(err)
        alert(
          "Invalid Username or Password."
        )
      })
    return navigate("/App")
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
        
        <button className="logins">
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
