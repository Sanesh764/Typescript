
import type {Chai} from "../types.ts";
import {ChaiCard} from "./Chaicard.tsx";

interface ChaiListProps{
    items:Chai[]
}
export function ChaiList({items}:ChaiListProps) {
  return (
    <div>
      {items.map((chai)=>(
        <ChaiCard
        key={chai.id}
        name={chai.name}
        price={chai.price}
        isSpecial={chai.price>30}
        />
      ))}
    </div>
  )
}

export default ChaiList
