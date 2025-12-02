import { useState } from 'react';
import{Madina} from'./j.jsx';
import{Card} from'./j.jsx';
import{Button} from'./j.jsx';
import{User} from'./j.jsx';
import './App.css';

import {Headr,Cobntent,Footer,Praduc,Students} from'./les4.jsx'; 

function App() {
  
    const [son, setSon] = useState(0)

  return (
    
    <div className="App">
      <div>
        <h1>{son}</h1>
      <button onClick={() => setSon(son+1) }>+</button>
      </div>
       
   
    <Headr />
    <Cobntent />
    <Footer />
    <Praduc />
      <Students />
    </div>
  );
}

export default App;
