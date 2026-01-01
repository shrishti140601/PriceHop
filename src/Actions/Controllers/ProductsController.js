import { myrouter } from "../Axiosinitializer/initAxios";


export const getBestProducts=async(data)=>{
    return await myrouter.post("/GetReviewUsingLimitedData",data);
}