import React from "react";

const CheckoutCard = ({ name, price, img}) => {
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <div className="card-body">
            <img src={img} alt="" />
          <h2 className="card-title">{name}</h2>
          <div className="card-actions">
            <p> Price : {price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutCard;
