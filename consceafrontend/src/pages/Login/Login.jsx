import axios from "axios";
import './Login.css'
import UserConstants from "../../Components/UserConstants";
import { BrowserRouter, Routes, Route, useNavigate} from "react-router-dom";

export default function Login() {
  const navigate = useNavigate()
  
  // handles customer login
  async function LoginUser() {
    
    const form = document.getElementById("submitLogin")

    form.addEventListener("submit", (e) => {
      e.preventDefault()
    })

    const formData = new FormData()
    const username = document.getElementById("username").value
    const password = await passToSHA256Hex((document.getElementById("password")).value)

    console.log("username: " + username )
    console.log("password: " + password)
    formData.append("username", username)
    formData.append("password", password)
    return navigate("/App")
  
    axios
      .post('http://localhost:5000/Account/Login?username='.concat(username), password)
      .then((res) => {
        if (res.status === 200) {
          console.log(res)
          UserConstants.setLocalStorage("userId", res.data.id)
          UserConstants.setLocalStorage("firstName", res.data.firstName)
          UserConstants.setLocalStorage("lastName", res.data.lastName)

          console.log(UserConstants.getLocalStorage("userId", ""))

          return navigate("/App")

        } else {
          alert(
            "Invalid Username or Password."
          )
        }
      })
      .catch((err) => {
        console.log(err)
        alert(
          "Invalid Username or Password."
        )
      })
  }

  // Usage: Pass plain-text password string to passToSHA256Hex and it will return a hexadecimal string that encodes the password hash.
  // Use the encoded hexstring as the password hash parameter on the Login endpoints

  async function hashPassword(pass) {
    const unicodedPass = new TextEncoder().encode(pass)
    return await crypto.subtle.digest('SHA-256', unicodedPass)
  }

  async function passToSHA256Hex(password) {
    return await hashPassword(password).then((hash) => {
      var digestBytes = new Uint8Array(hash)
      var hex = ''
      for (let i=0; i < digestBytes.length; ++i) {
        var byteStr = digestBytes[i].toString(16)
        byteStr = byteStr.length === 1 ? '0' + byteStr : byteStr
        hex = hex + byteStr
      }
      return hex
    });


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