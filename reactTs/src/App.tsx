import './App.css'
import {ChaiCard} from "./components/Chaicard.tsx";
import { Counter } from './components/Counter.tsx';

import type {Chai} from "./types.ts";
import ChaiList from "./components/ChaiList.tsx";
import OrderForm from './components/OrderForm.tsx';
import { Card } from './components/Card.tsx';

const menu:Chai[]=[
  {id:1,name:"masala",price:30},
  {id:2,name:"adRAKH",price:20},
  {id:3,name:"lemon",price:10},
]
function App() {
  return (
    <>
      <h1>hello</h1>
      <h1>heloo sanesh</h1>
      <ChaiCard name="headphone"  price={4500} />
      <ChaiCard name="iphone"  price={677800} />
      <div>
        <Counter/>
      </div>
      <div>
        <ChaiList items={menu} />
      </div>
      <div>
        <OrderForm 
        onSubmit={(ordder)=>{
          console.log("Placsed",ordder.name,ordder.cups);
          
        }}
        />
      </div>
        <div>
          <Card
          title="chai aur chaiscript"
          footer={<button>order now</button>}
          />
        </div>
    </>
  )
}

export default App
