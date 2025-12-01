import React from "react";

const About = () => {
  return (
    <>
      <section className="py-5" style={{marginTop:"60px"}} >
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="fw-bold text-warning">About Homesmart</h1>
            <p className="text-muted w-75 mx-auto">
              Homesmart is a modern smart home solutions company focused on
              lighting automation and control. We believe in making technology
              simple, efficient, and sustainable for every household.
            </p>
          </div>

          <div className="row align-items-center mb-5">
            <div className="col-md-6">
              <img
                src="./img/applogoproject.png"
                alt="Mission"
                className="img-fluid rounded shadow-sm"
              />
            </div>
            <div className="col-md-6">
              <h3 className="text-warning">Our Mission</h3>
              <p>
                Our mission is to empower people to manage their home
                environments effortlessly. By integrating intelligent lighting
                and automation, we aim to improve comfort, energy efficiency,
                and sustainability worldwide.
              </p>
            </div>
          </div>

          <div className="text-center mb-4">
            <h3 className="text-warning">Our Team</h3>
            <p className="text-muted">
              Meet the passionate team driving innovation at Homesmart.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4 text-center">
              <img
                src="./img/user3.jpg"
                className="rounded-circle mb-3"
                alt="Team member"
              />
              <h5>Ravi Sharma</h5>
              <p className="text-muted mb-1">Founder & CEO</p>
              <p className="small text-secondary">
                Leads vision and product strategy with over 10 years in IoT
                solutions.
              </p>
            </div>

            <div className="col-md-4 text-center">
              <img
                src="./img/user2.jpg"
                className="rounded-circle mb-3"
                alt="Team member"
              />
              <h5>Taarak Mehta</h5>
              <p className="text-muted mb-1">CTO</p>
              <p className="small text-secondary">
                Heads development, ensuring our products stay cutting-edge and
                secure.
              </p>
            </div>

            <div className="col-md-4 text-center">
              <img
                src="./img/user1.jpg"
                className="rounded-circle mb-3"
                alt="Team member"
              />
              <h5>Arjun Patel</h5>
              <p className="text-muted mb-1">Marketing Lead</p>
              <p className="small text-secondary">
                Connects Homesmart to users through campaigns that inspire smart
                living.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
