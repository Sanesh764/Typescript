
interface Chai{
    flavor:string
    price:number
    milk?:boolean
}
const masala:Chai={
    flavor:"massla",
    price:45
}
interface Shop{
    readonly id:number
    name:string
}

const s:Shop={id:1,name:"chai code caffee"}

interface DiscountCalculator{
    (price:number):number
}
const apply50:DiscountCalculator=(p)=> p*0.5

interface TeaMachine{
    start():void;
    stop():void
}

const machine:TeaMachine={
    start(){
        console.log("start");
        
    },
    stop(){
        console.log("stop");
        
    }
}

//index signature

interface chaiRatings{
    [flavor:string]:number
}
const ratings:chaiRatings={
    masala:4.5,
    ginger:4.5
}

interface User{
    name:string
}
interface User{
    age:number
}
const u:User={
    name:"sanesh",
    age:22
}

interface A {a :string}
interface B {b :string}

interface c extends A,B {}

//generic