
import './App.css';
import { useState } from 'react';


function App() {
  const[p,parollar] = useState("12345");
  function ozgar() {
    if (p === "12345") {
      parollar("****");
    } else {
      parollar("12345");
    }

  }

  const [salom, alik] = useState([
    {title: "Salomlar", id:1},
     {title: "sl", id:2},
      {title: "sr", id:3}
  ])



const deletee =(id) =>{
  alik((pre)=>{
    return pre.filter((event)=>{
      return event.id !== id
    })
  })
}
  const [m, malumot] = useState([
    {title: "name:Gulasal, hobby:play Voleboll, age:2011 " , id:1},
    {title: "name:Mahliyo, hobby:play Voleboll, age:2011 " , id:2},
    {title: "name:Gulshoda, hobby:play Voleboll, age:2010 " , id:3},
    {title: "name:Madina, hobby:play Voleboll, age:2010 " , id:4}

  ])
  const delett =(id) =>{
    malumot((pre)=>{
      return pre.filter((event)=>{
        return event.id !== id
      })
    }
  )
  return (
    <div className="App">
      <div>
    <h1>{p}</h1>
    <button onClick={ozgar}>O'zgartirish</button>
    </div>
    <div>
      {salom.map((sat)=>{
        return(
          <div key={sat.id}>
            <h1>{sat.title}</h1>
            <button onClick={()=>deletee(sat.id)}>Delete</button>

          </div>
          
        )
      })}
    </div>
    <div>
      {m.map((item)=>{
        return(
          <div key={item.id}>
            <h1>{item.title}</h1>
            <button onClick={()=>delett(item.id)}>Delete</button>
            </div>
        )
      })}
    </div>
    </div>
  );
}}

export default App;
