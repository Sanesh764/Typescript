
function wrapInArray <T> (item:T) : T[] {

    return [item]
}
wrapInArray("masala")
wrapInArray(23)
wrapInArray(true)
wrapInArray({flavor:"ginger"})

function pair <A,B> (a:A,b:B) : [A,B]{
    return [a,b]
}

pair("masala","test")
pair("sanesh",23)
pair("masala",{flavor:"ginger"})

interface Box<T> {
    content:T
}
const numberBox:Box<number>={content:20}
const numberBoxCup:Box<string>={content:"sanesh"}


interface ApiPromise<T>{
    status:number,
    data:T
}

const res:ApiPromise<{flavor:string}>={
    status:200,
    data:{flavor:"masala"}
}