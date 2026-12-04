import React, { useState } from "react";

const NumberExample = () => {
  const [count, setCount] = useState(10);
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(1000);

  return (
    <div>
      <h2>Example Counter</h2>

      <div className="container">
        <div className="row g-3">
          {/* Card 1: Count */}
          <div className="col-md-4">
            <div className="card border border-dark p-3">
              <h3>Count : {count}</h3>

              <button
                type="button"
                className="btn btn-success mb-2"
                onClick={() => setCount((prev) => prev + 1)}
              >
                +
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setCount((prev) => prev - 1)}
              >
                -
              </button>
            </div>
          </div>

          {/* Card 2: Products Quantity */}
          <div className="col-md-4">
            <div className="card border border-dark p-3">
              <h3>Products Quantity</h3>
              <h3>Product Quantity : {quantity}</h3>

              <button
                type="button"
                className="btn btn-primary mb-2"
                onClick={() => setQuantity((prev) => prev + 1)}
              >
                +
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setQuantity((prev) => (prev > 0 ? prev - 1 : 0))}
              >
                -
              </button>
            </div>
          </div>

          {/* Card 3: Product Price */}
          <div className="col-md-4">
            <div className="card border border-dark p-3">
              <h3>Product Price</h3>
              <h2>Price : ₹{price}</h2>

              <button
                type="button"
                className="btn btn-success mb-2"
                onClick={() => setPrice((prev) => prev + 100)}
              >
                Add ₹100
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setPrice((prev) => (prev >= 100 ? prev - 100 : 0))}
              >
                Remove ₹100
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberExample;