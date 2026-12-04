import React, { useState } from "react";

const BooleanExample = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div className="container">
      <div className="row g-3">
        {/* Show and Hide Password Section */}
        <div className="col-md-4">
          <h2>Boolean Example</h2>

          <input
            type={showPassword ? "text" : "password"}
            className="form-control mb-2"
            value="admin123"
            readOnly
          />

          <button
            type="button"
            className="btn btn-warning"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>
        </div>

        {/* Like and Unlike Section */}
        <div className="col-md-4">
          <h2>Like Example</h2>

          <button
            type="button"
            className={liked ? "btn btn-primary" : "btn btn-danger"}
            onClick={() => setLiked((prev) => !prev)}
          >
            {liked ? "❤️ Liked" : "🤍 Unlike"}
          </button>

          <p className="mt-2">
            {liked ? "You liked this post!" : "Like this post"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BooleanExample;