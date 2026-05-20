import React from 'react'
import { useState } from 'react'
import axios from 'axios';

const AddProduct = () => {

    const [title , setTitle] = useState("");
     const [price , setPrice] = useState("");
      const [image , setImage] = useState("");


      async function saveProduct() {
        await axios.post("http://localhost:3000/products" , {
            title , price , image
        });
        alert("product added");
      };

  return (
    <div>

      <h1>Add Product</h1>
      <input type="text" placeholder='product title'
       onChange={(e) => setTitle(e.target.value)} />

       <input type="number" placeholder='product price' 
       onChange={(e) => setPrice(e.target.value)} />

       <input type="url"  placeholder='image Url'
       onChange={(e) => setImage(e.target.value)}/>

       <button onClick={saveProduct}>Save Prodcut </button>
    </div>
  )
}

export default AddProduct
