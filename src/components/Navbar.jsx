import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserInfoContext } from "../context/UserInfoContext";
import { LinkContext } from "../context/LinksContext.jsx";

const Navbar = () => {

   const {userInfo} = useContext(UserInfoContext);
   const {getLinkDetails} = useContext(LinkContext);

   const NavLinks = getLinkDetails(userInfo.userrole);

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark fixed-top mb-5 ">
        <div className="container">
          <Link className="navbar-brand text-warning fs-4 fw-bold" to="home">
            Homesmart
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navmenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navmenu">
            <ul className="navbar-nav ms-auto align-items-lg-center">
               {NavLinks.map((link , idx)=>{
                return (
                  <li className="nav-item" key={idx}>
                    <Link className="nav-link" to={link.linkurl} >
                      {link.linkname}
                    </Link>

                  </li>
                )
               })}

              {/* <li className="nav-item">
                <Link to="about" className="nav-link">
                  About us
                </Link>
              </li>

              <li className="nav-item">
                <Link to ="contact" className="nav-link" >
                  Contact us
                </Link>
              </li>

              <li className="nav-item ms-2">
                <Link to="login" className="nav-link">
                  Login
                </Link>
              </li>

              <li className="nav-item ms-2">
                <Link to="register" className="nav-link">
                  Sign up           
                </Link>
              </li> */}

              <li className="nav-item ms-2">
                <span className="btn btn-warning">
                  {/* {userInfo.userfname + userInfo.userlname}
                   */}
                   {`${userInfo?.userfname || ""} ${userInfo?.userlname || ""}`}

                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
