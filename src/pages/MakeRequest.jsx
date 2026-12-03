import axios from 'axios'
import React, { useEffect, useState } from 'react'

const MakeRequest = () => {
  const [products, setproducts] = useState([])
  const [loading, setloading] = useState(true)
  useEffect(() => {
    const fetchProducts = async () => {

      try {
        const response = await axios.get("https://dummyjson.com/products")
        console.log(response);
        console.log(response.data.products);
        setproducts(response.data.products)
        setloading(false);
      } catch (error) {
        console.log(error);
        setloading(false)
      }
    };
    fetchProducts();
  }, []);
  return (
    <div>
      {loading ? (<button className="btn btn-primary" type="button" disabled>
        <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span role="status">Loading...</span>
      </button>) : (<div className="d-flex gap-2 flex-wrap">
        {products.map((prod, index) => (
          <div className="card" style={{ width: "18rem" }} key={index}>
            <img src={prod.images[0]} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">{prod.title}</h5>
              <p className="card-text">{prod.description}</p>
              <p className="card-text"> <p style={{ fontWeight: "bold" }}>Category:</p> {prod.category}</p>
              <p className="card-text">Price: ${prod.price}</p>
              <div className="d-flex gap-2">
                <a href="#" className="btn btn-success"> Add to cart</a>
                <a href="#" className="btn btn-dark"> Order now</a>
              </div>
            </div>
          </div>
        ))}
      </div>)}
    </div>
  )
}

export default MakeRequest