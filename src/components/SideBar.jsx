import React from 'react';
import CheckoutCard from './CheckoutCard';

const SideBar = ({checkout, store, amount}) => {
    return (
        <div className='px-3'>
            <div>
                {checkout.map(elem => (
                    <CheckoutCard name={elem.name} total={amount} number={store} img={elem.image} price={elem.price}/>
                ))}
            </div>
            <div className='flex items-center justify-between'>
                <p>Number Of Products : {store}</p>
                <p>Total Amout : {amount}</p>
            </div>
        </div>
    );
};

export default SideBar;