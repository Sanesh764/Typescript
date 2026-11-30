function makeChai(type:string,cups:number){
    console.log(`Making ${cups} cus of ${type}`);
    
}

makeChai("masala",3)

function getChaiPrice():number{
    return 12
}

function makeOrder(order:string){
    if(!order) return null
    return order
}

function logChai():void{
    console.log("chai hai ready");
    
}

// function orderChai(type?:string){
//     console.log(type);
    
// }

function orderChai(type:string="Masala"){
    console.log(type);
    
}

function createChai(order:{
    type:string;
    suger:number;
    size:"small" |"large"
}):number{
    return 4
}