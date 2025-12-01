import React, { useEffect, useState } from "react";
import logo from "../assets/applogoproject.png";
import Card from "../components/Card";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

const MainPage = () => {
  const [products, setProducts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const searchText = searchParams.get("q") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      let url = "";
      if (!searchText) {
        url = "https://dummyjson.com/products";
      } else {
        url = `https://dummyjson.com/products/search?q=${searchText}`;
      }

      const res = await axios.get(url);
      setProducts(res.data.products);
    };

    fetchProducts();
  }, [searchText]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { q: value } : {});
  };

  // const jobOpenings = [
  //   {
  //     brandLogo: "https://img.icons8.com/color/100/google-logo.png",
  //     companyName: "Google",
  //     datePosted: "5 days ago",
  //     post: "Frontend Developer",
  //     tag1: "Full Time",
  //     tag2: "Junior Level",
  //     pay: 55,
  //     location: "Mumbai, India",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=100&id=36099&format=png",
  //     companyName: "Amazon",
  //     datePosted: "1 week ago",
  //     post: "React Developer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: 65,
  //     location: "Pune, India",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=96&id=PvvcWRWxRKSR&format=png", // Meta
  //     companyName: "Meta",
  //     datePosted: "10 days ago",
  //     post: "UI/UX Engineer",
  //     tag1: "Part Time",
  //     tag2: "Junior Level",
  //     pay: 45,
  //     location: "Remote",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=100&id=30840&format=png",
  //     companyName: "Apple",
  //     datePosted: "2 weeks ago",
  //     post: "Full Stack Developer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: 72,
  //     location: "Bengaluru, India",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=96&id=22989&format=png",
  //     companyName: "Microsoft",
  //     datePosted: "3 days ago",
  //     post: "Software Engineer",
  //     tag1: "Full Time",
  //     tag2: "Junior Level",
  //     pay: 60,
  //     location: "Hyderabad, India",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=96&id=20519&format=png",
  //     companyName: "Netflix",
  //     datePosted: "4 weeks ago",
  //     post: "Backend Developer",
  //     tag1: "Contract",
  //     tag2: "Senior Level",
  //     pay: 80,
  //     location: "Remote",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=96&id=34784&format=png",
  //     companyName: "Tesla",
  //     datePosted: "1 week ago",
  //     post: "Software Engineer - Autopilot",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: 85,
  //     location: "California, USA",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=96&id=yqf95864UzeQ&format=png",
  //     companyName: "NVIDIA",
  //     datePosted: "6 days ago",
  //     post: "AI Engineer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: 95,
  //     location: "Pune, India",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=100&id=FBO05Dys9QCg&format=png",
  //     companyName: "OpenAI",
  //     datePosted: "3 weeks ago",
  //     post: "ML Engineer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: 120,
  //     location: "Remote",
  //   },
  //   {
  //     brandLogo: "https://img.icons8.com/?size=100&id=118571&format=png",
  //     companyName: "Adobe",
  //     datePosted: "8 days ago",
  //     post: "UI Engineer",
  //     tag1: "Part Time",
  //     tag2: "Junior Level",
  //     pay: 50,
  //     location: "Noida, India",
  //   },
  // ];

  return (
    <>
      <section className="bg-dark  text-light hero-section">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row align-items-center justify-content-between my-5 gap-4">
            <div className="flex-grow-1">
              <h1>
                Welcome to <span className="text-warning">Homesmart</span>
              </h1>
              <p className="lead my-4 text-start">
                Homesmart is a smart lighting control app that lets you manage
                all your lights directly from your mobile phone. Turn lights
                on/off, adjust brightness, create schedules and scenes, and save
                energy—no technical expertise required.
              </p>
              <p>
                <a href="#features" className="btn btn-warning btn-lg me-2">
                  Explore features
                </a>
                <a href="#contact" className="btn btn-outline-light btn-lg">
                  Contact sales
                </a>
              </p>
            </div>
            <img
              className="img-fluid hero-img d-none d-lg-block"
              src={logo}
              alt="Homesmart logo"
            />
          </div>
        </div>

        <div className="d-flex gap-2 align-items-center justify-content-center">
          <h2 className="text-warning">Search Products</h2>
          <input
            type="search"
            placeholder="Search products"
            value={searchText}
            onChange={handleSearch}
          ></input>
        </div>

        <h1 className="text-center text-warning mb-5">Products</h1>
        <div className="container d-flex justify-content-center  gap-3 flex-wrap pb-4 ">
          {products.map((product) => {
            return (
              <Card
                key={product.id}
                image={product.thumbnail}
                pTitle={product.title}
                brandName={product.brand}
                price={product.price}
                tag1={product.tags[0]}
                tag2={product.tags[1]}
                pID={product.id}
              />
            );
          })}
        </div>
      </section>
    </>
  );
};

export default MainPage;
