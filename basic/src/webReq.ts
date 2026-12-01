
import axios,{type AxiosResponse} from 'axios';
interface Todo{
    userId:number;
    id:number;
    title:string;
    completed:boolean
}

// axios.get("https://jsonplaceholder.typicode.com/todos/1")
// .then(res=>{
//     console.log(res.data);
    
// });

const fetchData=async ()=>{
    try{
        const response :AxiosResponse<Todo>=await axios.get("https://jsonplaceholder.typicode.com/todos/1");
        console.log("TODO",response.data);
        
    }catch(error:any){
        if(axios.isAxiosError(error)){
            console.log("Axios error",error.message);
            if(error.response){
                console.log(error.response.status);
                
            }
        }
        
    }
}