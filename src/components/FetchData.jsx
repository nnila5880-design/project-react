import { useState } from "react";
import { useEffect } from "react";
import Card from "./Card";

const FetchData = ({setAmount, setStore, setCheckout , checkout}) => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const dataFetch = async () => {
      const response = await fetch("/data.json");
      const data = await response.json();
      setData(data);
    };
    dataFetch();
  }, []);

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] p-6 bg-white gap-3">
      {data.map((elem) => (
        <Card
          key={elem.id}
          name={elem.name}
          price={elem.price}
          rating={elem.rating}
          stock={elem.stock}
          url={elem.image}
          des={elem.description}
          setStore={setStore}
          setAmount={setAmount}
          checkout = {checkout}
          setCheckout={setCheckout}
        />
      ))}
    </div>
  );
};

export default FetchData;
