// PROFILE PAGE
// PURPOSE: Display user's profile information
// TODO: Handle Logout
// BONUSES: Reset Password, Profile Pictures
import './Profile.css'
import React, { useState } from 'react';
import axios from "axios";
import UserConstants from "../../Components/UserConstants"
import { useNavigate} from "react-router-dom";
// Mock profile information
const data2 = { fName: "Ronak", lName: "Sanghavi", role:"Solutions Architect", email: "RonakSa@email.com", mobile:"8033221234", username:"RonakSa"};

export default function Profile() {
    const [data, setData] = useState({
        "id": 1083,
        "username": "foobar",
        "firstName": "Foo",
        "lastName": "Bar",
        "email": "foo@bar.baz",
        "mobile": "0000000",
        "grade": "A",
        "role": "lorem ipsum",
        "isOnline": false
    });
    const [dataLoaded, setDataLoaded] = useState(false);
    const navigate = useNavigate();
    const userId = UserConstants.getLocalStorage("userId", "")
    async function Logout() {
        return await axios.post('https://conscea-backend.azurewebsites.net/Account/Logout?accountId=' + userId).then(
            async (rsp) => {
                if (rsp.status!=200)
                    return navigate("/App");
                else
                    return navigate('/');
                
            }
        )
    }

    axios.get("https://conscea-backend.azurewebsites.net/Account/"+userId).then(
        (rsp) => {
            setData(rsp.data);
            setDataLoaded(true);

        });
 
    return (
        <body>
                <h1>Profile</h1>

                {/* <table class="profile">
                    <tr>{data2.fName} {data2.lName}</tr>
                    <tr>{data2.role}</tr>
                    <tr>Email: {data2.email}</tr>
                    <tr>Mobile: {data2.mobile}</tr>
                    <tr>Username: {data2.username}</tr>
                </table> */}

                <table class="profile" hidden={!dataLoaded}>
                    <tr>{data.firstName} {data.lastName}</tr>
                    <tr>{data.role}</tr>
                    <tr>Email: {data.email}</tr>
                    <tr>Mobile: {data.mobile}</tr>
                    <tr>Username: {data.username}</tr>
                </table>


                {/* <button class="profilebtn">Reset Password</button> */}
                {/* <button class="profilebtn">Upload Photo</button> */}
                <button class="profilebtn" onClick={Logout}>Logout</button>
        </body>
    )
}
