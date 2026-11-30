
const chaiFlavours: string[]=["masala","adrakh"]

const chaiPrice:number[]=[10,23]

const rating:Array<number>=[4,5,4.2]

type Chai={
    name:string;
    price:number
}

const menu:Chai[]=[
    {name:"masala",price:14},
    {name:"adrakh",price:23}
]

menu.push({name:"garam",price:34});

const cities:readonly string[]=["patna","pune"]

const table:number[][]=[
    [1,2,3],
    [2,4,5]
]

let chaiTupple:[string,number];

chaiTupple=["masala",20]
chaiTupple=["garam",12]

let userInfo:[string,number,boolean?]

userInfo=["snaesh",12,true]
userInfo=["suna",34]

const location:readonly[number,number]=[23.45,56.67]

const chaiItems:[name:string,price:number]=['masala',34]


enum cupSize {
    SMALL,MEDIUM,LARGE
}
const size=cupSize.LARGE;

enum Staus{
    PENDING=100,
    SERVED,//101 //automatically 101 iske next 102
    CANCELLED //102
}

enum chaiType{
    MASALA="masala",
    GINGER="ginger"
}

function makeChai(type :chaiType){
    console.log(`making ${type}`);
    
}
makeChai(chaiType.GINGER)

enum RandomEnum{
    ID=1,
    NAME="chai"
}

const enum Sugers{
    LOW=1,
    MEDIUM=2,
    HIGH=3
}

const s=Sugers.HIGH

let t:[string,number]=["chai",10]
t.push("extra")