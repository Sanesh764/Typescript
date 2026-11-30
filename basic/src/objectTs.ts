
const chai={
    name:"masala chai",
    price:30,
    itHot:true
}
let tea:{
    name:string,
    price:number,
    itHot:boolean
}
tea={
    name:"ginger tea",
    price:25,
    itHot:true
}

type Tea={
    name:string;
    price:number
    ingredients:string[]
}

const adrakChai:Tea={
    name:"adrakh chai",
    price:34,
    ingredients:["ginger","green tea"]
}

type Cup={size:string};
let smallCup:Cup={size:"200ml"}
let bigCup={size:"500ml",meterial:"steel"};
smallCup=bigCup

type Brew={brewTime:number}
const coffee={brewTime:5,beans:"Arbica"}
const chaiBrew:Brew=coffee

type User={
    username:string,
    password:string
}
let u :User={
    username:"sanesh",
    password:"123"
}

type Item={name:string, quantity:number}
type Address={street:string,pin:number}

type Order={
    id:string;
    items:Item[];
    addreess:Address
}

// type Chai={
//     name:string;
//     price:number;
//     isHot:boolean
// }

// const updatedChai=(updates:Partial<Chai>)=>{
//     console.log(`updating chai with ${updates}`);
    
// }
// updatedChai({price:25})
// updatedChai({isHot:false})
// updatedChai({})

// type ChaiOrder={
//     name:string;
//     quantity:number
// }
// const plceOrder=(order:Required<ChaiOrder>)=>{
//     console.log(order);
    
// }
// plceOrder({
//     name:"massala chai",
//     quantity:2
// })

type Chai={
    name:string;
    price:Number;
    isHot:boolean;
    ingredints:string[]
}
type basicChaiInfo=Pick<Chai,"name" | "price">;

const chaiInfo:basicChaiInfo={
    name:"Lemon tea",
    price:30
}

type chaiNew={
    name:string;
    price:Number;
    isHot:boolean;
    secretIngredints:string;
}
type publicChai=Omit<Chai,"secretIngredints">;