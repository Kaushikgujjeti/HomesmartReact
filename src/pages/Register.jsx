import React from "react";
import { useReducer } from "react";


const initialData = {
  username:"",
  email:"",
  password:"",
  confirmpassword:""
};

const reducer = (state,action) => {
  return {
    ...state,
    [action.field]: action.value
  }

}

const Register = () => {

  const [state,dispatch] = useReducer(reducer, initialData);
  const handleChange = (e) => {
    dispatch(
      {
        field: e.target.name,
        value: e.target.value
      }
    );
  };

  const handleSubmit = () => {
    
      console.log(state);
      alert("Registered Successfully")
    
  }



  return (
    <>
      <div className="bg-light d-flex justify-content-center align-items-center ">
        <div
          className="card shadow p-4 text-center"
          style={{ maxWidth: "400px", width: "100%", borderRadius: "15px" , marginTop:"80px", marginBottom:"80px"}}
        >
          <h3 className="text-black fw-bold mb-3">Registration</h3>

          <form className="text-start">
            <div className="mb-3">
              <label htmlFor="username" className="form-label fw-semibold">
                Username
              </label>
              <input
                type="text"
                className="form-control"
                name="username"
                id="username"
                placeholder="Enter username"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email ID
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                id="email"
                placeholder="Enter a valid email address"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="form-control"
                id="password"
                placeholder="Enter your password"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label
                htmlFor="confirmPassword"
                className="form-label fw-semibold"
              >
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmpassword"
                className="form-control"
                id="confirmPassword"
                placeholder="Confirm your password"
                onChange={handleChange}
                required
              />
            </div>

            <div className="text-center">
              <button onClick={handleSubmit} type="button" className="btn btn-warning btn-sm px-4">
                Register
              </button>
            </div>
          </form>

          <div className="mt-3">
            <p className="small mb-0 text-center">
              Already a user?
              <a
                href="login.html"
                className="text-decoration-none text-primary fw-semibold"
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
