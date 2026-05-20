import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Products = () => {

    const [products, setProducts] = useState([]);

    async function getProduct() {
        const response = await axios.get("http://localhost:3000/products");
        setProducts(response.data);
    }

    useEffect(() => {
        getProduct();
    }, []);

    return (
        <div>
            <h1>Products</h1>

            <div>
                {products.map((product) => {
                    return (
                        <div key={product._id}>
                            <img src={product.image} alt="" />
                            <h3>{product.title}</h3>
                            <p>${product.price}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Products;