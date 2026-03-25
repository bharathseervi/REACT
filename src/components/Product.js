import React from "react";

export default function Product(props) {
  return (
    <div className="row mb-3">

      <div className="col-5">
        <h2>
          {props.product.name}
          <span className="badge text-bg-secondary ms-2">
            ₹{props.product.price}
          </span>
        </h2>
      </div>

      <div className="col-3">
        <button
          className="btn btn-danger mx-1"
          onClick={() => props.decrementQuantity(props.index)}
        >
          -
        </button>

        <button className="btn btn-warning mx-1">
          {props.product.quantity}
        </button>

        <button
          className="btn btn-success mx-1"
          onClick={() => props.incrementQuantity(props.index)}
        >
          +
        </button>
      </div>

      <div className="col-4">
        ₹{props.product.quantity * props.product.price}
      </div>

    </div>
  );
}