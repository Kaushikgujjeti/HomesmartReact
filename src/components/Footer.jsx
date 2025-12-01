import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <h5 className="text-white">Homesmart</h5>
              <p className="small text-white">
                Smart lighting solutions for modern homes — control, automate
                and save.
              </p>
            </div>
            <div className="col-md-2 footer-links">
              <h6 className="text-white">Product</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#testimonials">Testimonials</a>
                </li>
              </ul>
            </div>
            <div className="col-md-3 footer-links">
              <h6 className="text-white">Company</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="text-white">Follow</h6>
              <div className="d-flex gap-2">
                <a className="btn btn-outline-light btn-sm" href="#">
                  <i className="bi bi-twitter"></i>
                </a>
                <a className="btn btn-outline-light btn-sm" href="#">
                  <i className="bi bi-facebook"></i>
                </a>
                <a className="btn btn-outline-light btn-sm" href="#">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>
          </div>

          <hr className="my-4" />
          <div className="text-center small text-muted">
            &copy; 2025 Homesmart — All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
