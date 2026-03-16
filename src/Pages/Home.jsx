import React, { useContext } from "react";
import Card from "react-bootstrap/Card";
import Blog from "../assets/blog.png";
import Button from "react-bootstrap/esm/Button";
import Blogcard from "../Components/Blogcard";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import { getHomeBlogApi } from "../services/AllApi";
import { loginContext } from "../context/Context";

function Home() {

  const [token, setToken] = useState("");

  const {setLoggedIn} = useContext(loginContext)

  const [homeBlogs, setHomeBlogs] = useState([]);

  

  const getHomeBlog = async () => {
    const result = await getHomeBlogApi();
    setHomeBlogs(result.data);
  };

  const navigate = useNavigate()

  const LogOut=()=>{

    setLoggedIn(false)
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("existingUser")
    setToken("")

  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"));
    }

    getHomeBlog();
  },[]);

  console.log(homeBlogs);

  return (
    <>
      <div
        className="d-flex justify-content-center py-5"
        style={{ backgroundColor: "darkcyan" }}
      >
        <Card
          style={{ width: "60rem", height: "14rem", borderRadius: "20px" }}
          className="shadow"
        >
          <Card.Body className="text-center">
            <Card.Title
              style={{
                fontSize: "39px",
                fontWeight: "bold",
                color: "darkcyan",
              }}
            >
              <img
                src={Blog}
                width={80}
                height={80}
                style={{ color: "darkcyan" }}
              />
              BLOGsite
            </Card.Title>
            <div className="mt-5">
              <div className="row">
                <div className="col-md-4"></div>

                <div className="col-md-4">
                  {!token ? (
                    <div className="d-flex justify-content-evenly">
                      <Link to={"/register"}>
                        <Button
                          variant="outline-primary"
                          style={{ fontSize: "16px" }}
                          className="me-1"
                        >
                          Sign Up
                        </Button>
                      </Link>

                      <Link to={"/login"}>
                        <Button
                          variant="outline-success"
                          style={{ fontSize: "16px" }}
                          className="me-1"
                        >
                          Log In
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="d-flex justify-content-between">
                      <Link to={"/Dashboard"}>
                        <Button
                          variant="outline-warning"
                          style={{ fontSize: "16px" }}
                          className="ms-1"
                        >
                          Dashboard
                        </Button>
                      </Link>
  
                      <Button
                          variant="outline-danger"
                          style={{ fontSize: "16px" }}
                          className="ms-1"
                          onClick={LogOut}
                        >
                          Log Out
                        </Button>
                    </div>
                    
                  )}
                </div>
                <div className="col-md-4"></div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>

      <h2
        className="my-5 mx-5"
        style={{ fontSize: "30px", fontWeight: "bold", color: "darkcyan" }}
      >
        Latest Blogs
      </h2>

      <div className="row my-3">
        <div className="col-md-1"></div>
        <div className="col-md-10">
          {homeBlogs?.length>0?<div className="row">
            {homeBlogs?.map((item)=>(<div className="col-md-4" key={item._id}>
              <Blogcard blog = {item} />
            </div>))}
          </div>:null}
        </div>
        <div className="col-md-1"></div>
      </div>

      <Link to={"/Blogs"} style={{ textDecoration: "none" }}>
        <h3
          style={{ fontSize: "20px", fontWeight: "bold", color: "darkcyan" }}
          className="text-center my-5"
        >
          View All →
        </h3>
      </Link>
    </>
  );
}

export default Home;
