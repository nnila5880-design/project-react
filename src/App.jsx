import { useState } from 'react';

import FetchData from './components/FetchData'
import Navbar from './components/Navbar'
import './index.css'
import SideBar from './components/SideBar';

function App() {
    const [checkout, setCheckout] = useState([])
   const [store, setStore] = useState(0);
  const [amout, setAmount] = useState(0);
  return (
    <>
      <div>
        <Navbar number={store} total={amout}/>
        <div className='flex w-full'>
        <div className={`${checkout.length > 0 ? 'w-[70%]' : 'w-full'}`}>
        
        <FetchData setStore={setStore} setAmount={setAmount} setCheckout={setCheckout} checkout={checkout}/>
      </div>
      {checkout.length > 0 && (
        <div className='flex-1'>
        <SideBar amount={amout} store={store} checkout={checkout}/>
      </div>
      )}
      </div>
      </div>
    </>
  )
}

export default App
