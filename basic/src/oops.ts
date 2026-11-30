
// class Chai {
//     flavour:string;
//     price:number

//     // constructor(flavour:string,price:number){
//     //     this.flavour=flavour
//     //     this.price=price
//     // }

//     constructor(flavour:string){
//         this.flavour=flavour
//         console.log(this);
        

//     }
// }

// const masalChai=new Chai("ginger")

// masalChai.flavour="masala"


class Chai{
    public flavor:string="masala"
    private secretIngredients="cardamon"
    reveal(){
        return this.secretIngredients //ok
    }
    
}

const c=new Chai()


class Shop{
    protected shopName="chai cornver"
}

class Branch extends Shop{
    getName(){
        return this.shopName
    }
}

new Branch().getName()


class Walet{
    #balance=100  //# ka mtb private veriable hota hai 

    getBalance(){
        return this.#balance
    }
}
const w=new Walet().getBalance


class Cup{
    readonly capacity :number=250

    constructor(capacity:number){
        this.capacity=capacity
    }
}

class ModernChai{
    private  _suger=2

    get suger(){
        return this._suger;
    }
    set suger(value:number){
        if(value>5) throw new Error("too sweet")
            this._suger=value
    }
}
const p=new ModernChai();
p.suger=45

class EkChai{
    static shopNmae ="chaicode caffe"
    constructor(public flavour:string){

    }
}
console.log(EkChai.shopNmae);

abstract class Drink{
    abstract make():void
}
class Mychai extends Drink{
    make(){
        console.log("browing chai");
        
    }
}

class Heater{
    heat(){}
}
class ChaiMaker{
    constructor(private heater :Heater){

    }
    make(){//composition
        this.heater.heat
    }
}