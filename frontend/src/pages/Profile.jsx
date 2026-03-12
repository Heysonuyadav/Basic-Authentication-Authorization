import { useQuery } from "@tanstack/react-query";
import api from "../api/api";

const Profile = () => {

    const token = localStorage.getItem('token');

    const{data, isLoading} = useQuery({
        queryKey: ['profile'],
        queryFn: async ()=>{
            const res = await api.get('/user/profile',{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
             console.log(res.data); 

            return res.data;
        }
    })

    if(isLoading){
        return <p>Loading...</p>
    }
    return (
        <div className="container">
            <h2>Profile</h2>
            <p>Name: {data?.name}</p>
            <p>Email: {data?.email}</p>
        </div>
    )
}


export default Profile;