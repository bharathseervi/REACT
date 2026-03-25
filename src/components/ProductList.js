import React from 'react';
import Product from './Product';

export default function ProductList(props) {
  return (
    <>
      {props.productList.map((product, i) => {
        return (
          <Product
            key={i}
            product={product}
            index={i}
            incrementQuantity={props.incrementQuantity}
            decrementQuantity={props.decrementQuantity} // ✅ important
          />
        );
      })}
    </>
  );
}