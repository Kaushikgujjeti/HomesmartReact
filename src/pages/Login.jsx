import React, { use, useContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { UserInfoContext } from "../context/UserInfoContext";


const Login = () => {
  // const [userName, setUserName] = useState("");
  // const [password, setPassword] = useState("");
  const [userData, setUserData] = useState([]);

  const Navigate = useNavigate();

  const userEmail = useRef("");
  const userPassword = useRef("");

  const {userInfoDetails} = useContext(UserInfoContext);

  useEffect(() => {
    const userApi = async () => {
      const response = await axios.get("https://dummyjson.com/users");
      setUserData(response.data.users);
    };
    userApi();
  }, []);

  useEffect(() => {
    console.log("User Data:", userData);
    userEmail.current.focus();
  }, [userData])
  


  const handleSubmit = () => {
    // console.log(userEmail, password);
    const result = userData.some(
      (user) => user.username === userEmail.current.value && user.password === userPassword.current.value
    );

    if (result) {

      const result1 = userData.find((user) => user.username === userEmail.current.value );
      userInfoDetails(result1);
      
      alert("Login Successful");
      Navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
      <div className="container d-flex justify-content-center align-items-center " style={{marginTop:"80px", height:"80vh"}}>
        <div className="  p-4 border rounded-3 shadow-lg" style={{maxWidth:"600px"}}>
          <div className="mb-3">
            <label htmlFor="userEmail" className="form-label fw-semibold">
              UserEmail
            </label>
            <input
              type="email"
              ref = {userEmail}
              className="form-control"
              id="username"
              placeholder="Enter your username"
              // onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              ref={userPassword}
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter your password"
              required
              // onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="d-grid justify-content-center">
            <button
              type="button"
              className="btn btn-warning btn-sm"
              onClick={handleSubmit}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
