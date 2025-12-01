import React from 'react'
import {useQuery} from '@tanstack/react-query'

const Demo5 = () => {

    const fetchUsers = async() => {
        const response = await fetch("https://dummyjson.com/products");
        return response.json();
    }

    const {data,isError ,error, isLoading}=useQuery({
        queryKey: ["products"],
        queryFn: fetchUsers,
    });

    if(isError){
        return(
            <h1>Error!!{error.message}</h1>
        )
    }else if(isLoading){
        return <h1>Loading...</h1>
    }

  return (
    <>
        {
                data.products.map((u) => (
                    <div key={u.id}>
                        <img src={u.thumbnail} alt="" />
                        <h3>{u.title}</h3>
                    </div>
                )


        )}
    

    </>
  )
}

export default Demo5