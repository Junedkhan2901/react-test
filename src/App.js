import { useState } from 'react';
import './App.css';

function App() {
  const [count, setcount] = useState(0);

  function setValuesToAddress(Address, value) {
    console.log("Address", Address);
    console.log('value', value);
  }

  async function Addnumber(inputaddress, lastvalue) {
    if (lastvalue < 9) {
      setcount(lastvalue + 1)
      setValuesToAddress(inputaddress, lastvalue + 1)
    }
    else {
      console.log('value is larger then expected')
    }
  }

  async function ClearState() {
    setcount(0);
  }


  return (
    <div className="App">


      <h2>-- Time 1Hr --</h2>

      <div>
        <input type='number' value={count} id='1' className='inputfield' onClick={() => Addnumber(1, count)} />
        <input type='number' id='2' className='inputfield' onClick={() => Addnumber(2, count)} />
        <input type='number' id='3' className='inputfield' onClick={() => Addnumber(3, count)} />
      </div>
      <div>
        <input type='number' id='4' className='inputfield' onClick={() => Addnumber(4, count)} />
        <input type='number' id='5' className='inputfield' onClick={() => Addnumber(5, count)} />
        <input type='number' id='6' className='inputfield' onClick={() => Addnumber(6, count)} />
      </div>
      <div>
        <input type='number' id='7' className='inputfield' onClick={() => Addnumber(7, count)} />
        <input type='number' id='8' className='inputfield' onClick={() => Addnumber(8, count)} />
        <input type='number' id='9' className='inputfield' onClick={() => Addnumber(9, count)} />
      </div>

      <div>
        <h4 style={{ cursor: "pointer" }} onClick={() => ClearState()} >clear</h4>
      </div>
    </div>
  );
}

export default App;
