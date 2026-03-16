import React from "react";
import Header from "../Components/Header";
import Blogcard from "../Components/Blogcard";
import Lock from '../assets/lock.gif'
import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { getAllBlogsApi } from "../services/AllApi";

function Blogs() {

  const [token,setToken] = useState()

  const [blog,setblog] = useState([])

  const [searchKey,setSearchKey] = useState("")

  const getAllBlogs = async(searchKey)=>{

    const result = await getAllBlogsApi(searchKey)

    /* console.log(result); */

    setblog(result.data)
    
  }

  useEffect(()=>{

    

    getAllBlogs(searchKey)

  },[searchKey])

  

  useEffect(()=>{

    if(sessionStorage.getItem('token')){

      setToken(sessionStorage.getItem('token'))
    }
  },[])

  /* console.log(searchKey); */
  

  return (
    <>


      <Header />

      <h2 className="text-center" style={{color:'black',fontWeight:'500'}}>All Blogs</h2>

      {token ?<div>
        <div className="d-flex justify-content-center my-5">
          <input
            type="text"
            style={{ width: "400px" }}
            placeholder="Search your blog here...   🔎"
            className="form-control me-1"
            onChange={(e)=>setSearchKey(e.target.value)}
          />
        </div>
  
        <div className="row my-5">
          <div className="col-md-1"></div>
  
          <div className="col-md-10">
            {blog?.length>0?<div className="row">

              {blog?.map((item)=>(<div className="col-md-4" key={item._id}>
                <Blogcard blog={item}/>
              </div>))}
  
              <div className="col-md-4"></div>
  
              <div className="col-md-4"></div>
            </div>: <p>Nothing to display here</p>}
          </div>
  
          <div className="col-md-1"></div>
        </div>
      </div>

:
        <div>
          <div className="d-flex justify-content-center my-5"><img src={Lock} alt="" width={370} height={350} style={{borderRadius:'200px'}}/></div>
  
          <div className="text-center mb-5"><h5 style={{fontWeight:'400'}}><Link to={'/login'} style={{color:'orange',fontWeight:'600',textDecoration:'none'}}>Sign In</Link>  to unlock the rest of the blogs...</h5></div>
        </div>}


    </>
  );
}

export default Blogs;
