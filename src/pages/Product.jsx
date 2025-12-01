import React, { use, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const [products, setProducts] = React.useState([]);
  // console.log(id);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProducts(res.data);
    };
    fetchData();
  }, [id]);

  return (
    <>
      <div className="h-100">
        <h1>{products.title}</h1>
        <img src={products.images && products.images[0]} alt={products.title} />
        <h2>Price: ${products.price}</h2>
        <h3>Description: {products.description}</h3>  
      </div>
    </>
  );
};

export default Product;
