import React from "react";
import { Heart, } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ image, pTitle, brandName, price, tag1, tag2, pID }) => {
  return (
    <div className="card">
      <div>
        <div className="top">
          <div className="tag">
            <h4>{tag1}</h4>
            <h4>{tag2}</h4>
          </div>
          <button>
           <Heart size={16} />
          </button>
        </div>

        <div className="center">
          <img src={image} alt="Product Image" />
        </div>
      </div>

      <div className="brand">
        <h3>{pTitle}</h3>
        <h2>{brandName}</h2>
      </div>

      <div className="bottom">
        <div>
          <h3>${price}</h3>
        </div>
        <Link to={`/product/${pID}`} className="button" >View more</Link>
      </div>
    </div>
  );
};

export default Card;
