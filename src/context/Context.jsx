import React, { createContext, useState } from "react"

export const addResponseContext = createContext({})

export const updateResponseContext = createContext({})

export const usernameContext = createContext("")

export const loginContext = createContext(false)

function Context({children}){

    const[addResponse,setAddResponse] = useState({})

    const [updateResponse,setUpdateResponse] = useState({})

    const [updateUsername,setUpdateUsername] = useState("")

    const [loggedIn,setLoggedIn] = useState(()=>{
      return !!(sessionStorage.getItem("token"))
    })

  return (

    <>
    
    <addResponseContext.Provider value = {{addResponse,setAddResponse}}>

    <updateResponseContext.Provider value = {{updateResponse,setUpdateResponse}}>
      
      <usernameContext.Provider value = {{updateUsername,setUpdateUsername}}>
        
        <loginContext.Provider value = {{loggedIn,setLoggedIn}}>
          
          {children}
          
          </loginContext.Provider>
        
        </usernameContext.Provider>
      
      </updateResponseContext.Provider>

    </addResponseContext.Provider>
    

    </>


  )
}

export default Context