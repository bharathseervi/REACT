import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import React, { useState } from 'react';
function App() {

  const [productList, setProductList] = useState([
    {
      price: 99999,
      name: "Iphone 10s max",
      quantity: 0,
    },
    {
      price: 9999,
      name: "Redmi 10s max",
      quantity: 0,
    }
  ]);

  const incrementQuantity = (index) => {
    let newProductList = [...productList];
    newProductList[index].quantity++;
    setProductList(newProductList);
  };

  const decrementQuantity = (index) => {
    let newProductList = [...productList];

    if (newProductList[index].quantity > 0) {
      newProductList[index].quantity--;
    }

    setProductList(newProductList);
  };

  return (
    <>
      <Navbar />

      <main className="container mt-5">
        <ProductList
          productList={productList}
          incrementQuantity={incrementQuantity}
          decrementQuantity={decrementQuantity}
        />
      </main>
    
    </>
  );
}

export default App;