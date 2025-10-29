import { useState } from "react";

const Card = ({
  name,
  price,
  rating,
  stock,
  url,
  des,
  setStore,
  setAmount,
  setCheckout,
  checkout,
}) => {
  const [number, setNumber] = useState(stock);

  function handleClick() {
    const itemExists = checkout.some((item) => item.name === name);

    if (!itemExists) {
      setCheckout((prev) => [...prev, { name, image: url, price }]);
    }
    if (number > 0) {
      setNumber((prev) => prev - 1);
      setAmount((prev) => prev + price);
      setStore((prev) => prev + 1);
    }
  }
  return (
    <div className="card bg-[#363030] w-96 shadow-sm">
      <figure>
        <img src={url} alt={name} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{des}</p>
        <div className="card-actions flex items-center justify-between">
          <div>
            <p>
              Price : <span className="font-semibold">{price}</span>
            </p>
            <p>
              Rating : <span className="font-semibold">{rating}</span>
            </p>
          </div>
          <div>
            <p>
              Stock : <span className="font-semibold">{number}</span>
            </p>
          </div>
        </div>
        <div onClick={() => handleClick()} className="btn">
          Add to cart
        </div>
      </div>
    </div>
  );
};

export default Card;
