import React from "react";
import Footer from "../Components/Footer";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/esm/Button";
import { IoMdHome } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { loginApi, registerApi } from "../services/AllApi";
import { useContext } from "react";
import { loginContext } from "../context/Context";

function Auth({ register }) {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
  });

  const {setLoggedIn} = useContext(loginContext)

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const { username, email, password } = userDetails;

    if (!username || !email || !password) {
      toast.info("please fill all fields");
    } else {
      const result = await registerApi(userDetails);

      if (result.status >= 200 && result.status < 300) {
        toast.success("Registered successfully");

        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else if (result.status == 409) {
        toast.warning("user already exists");

        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        toast.error("something went wrong");
      }
    }

    console.log(username, email, password);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = userDetails;

    if (!email || !password) {
      toast.warning("please fill all the fields");
    } else {
      const result = await loginApi({ email, password });

      console.log(result);

      if (result.status >= 200 && result.status < 300) {


        toast.success("Login successful");
        setLoggedIn(true)

        sessionStorage.setItem("token", JSON.stringify(result.data.token));
        sessionStorage.setItem(
          "existingUser",
          JSON.stringify(result.data.existingUser),
        );

        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/");
        }, 1000);
      } 
      
     
      else if (result.status == 406) {
        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        toast.warning("password doesnt match");

        
      }
      else if(result.status == 401){

        if(!email.includes('@gmail.com')){

          toast.warning('invalid email format')
        }
        else{

          setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        toast.warning("User doesnt exist");
        }

         

      } else {
        setUserDetails({
          username: "",
          email: "",
          password: "",
        });

        toast.error("Invalid email");
      }
    }
  };

  const refresh=()=>{

    setUserDetails({
      username:"",
      email:"",
      password:""
    })
  }

  console.log(userDetails);

  return (
    <>
      <div className="m-3">
        <Link to={"/"} style={{ textDecoration: "none", color: "black" }}>
          <Button variant="primary">
            <IoMdHome style={{ fontSize: "24px" }} />
          </Button>
          <span
            style={{ fontSize: "18px", fontWeight: "600" }}
            className="ms-2"
          >
            Back to Home
          </span>
        </Link>
      </div>

      <div className="row">
        <div className="col-md-2"></div>

        <div className="col-md-8">
          <Card
            border="success"
            style={{
              width: "100%",
              height: "550px",
              backgroundColor: "darkseagreen",
            }}
            className="my-5 shadow"
          >
            <Card.Body>
              <Card.Title
                className="text-center my-4"
                style={{ fontWeight: "600", fontSize: "25px" }}
              >
                {!register ? (
                  <h3>Login to your Account...</h3>
                ) : (
                  <h3>Register your Account...</h3>
                )}
              </Card.Title>

              <div className="row">
                <div className="col-md-3"></div>

                <div className="col-md-6">
                  <div className="mt-5">
                    {register && (
                      <input
                        type="text"
                        placeholder="username"
                        className="form-control my-4"
                        style={{ width: "100%" }}
                        onChange={(e) =>
                          setUserDetails({
                            ...userDetails,
                            username: e.target.value,
                          })
                        }
                        value={userDetails.username}
                      />
                    )}
                    <input
                      type="email"
                      placeholder="username@email.com"
                      className="form-control my-4"
                      style={{ width: "100%" }}
                      onChange={(e) =>
                        setUserDetails({
                          ...userDetails,
                          email: e.target.value,
                        })
                      }
                      value={userDetails.email}
                    />
                    <input
                      type="password"
                      placeholder="password"
                      className="form-control my-4"
                      style={{ width: "100%" }}
                      onChange={(e) =>
                        setUserDetails({
                          ...userDetails,
                          password: e.target.value,
                        })
                      }
                      value={userDetails.password}
                    />
                  </div>

                  <div className="d-flex justify-content-center flex-column text-center">
                    {register ? (
                      <div>
                        <Button
                          variant="danger"
                          style={{ width: "100%" }}
                          onClick={(e) => handleRegister(e)}
                        >
                          Register
                        </Button>

                        <p className="mt-2 " style={{ fontWeight: 500 }}>
                          Already a User? Click here to{" "}
                          <Link
                            to={"/login"}
                            style={{ textDecoration: "none", color: "red" }}
                            onClick={refresh}
                          >
                            Sign In
                          </Link>
                        </p>
                      </div>
                    ) : (
                      <div>
                        <Button
                          variant="warning"
                          className="mb-2"
                          style={{ width: "100%" }}
                          onClick={(e) => handleLogin(e)}
                        >
                          Sign In
                        </Button>

                        <p className="mt-2" style={{ fontWeight: 500 }}>
                          New User? Click here to{" "}
                          <Link
                            to={"/register"}
                            style={{ textDecoration: "none", color: "red" }}
                            onClick={refresh}
                          >
                            Register
                          </Link>
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-md-3"></div>
              </div>
            </Card.Body>
          </Card>
        </div>

        <div className="col-md-2"></div>
      </div>

      <ToastContainer />
    </>
  );
}

export default Auth;
