import React, { useContext } from "react";
import Profilepic from "../assets/profile.jpg";
import Button from "react-bootstrap/esm/Button";
import { useState } from "react";
import Collapse from "react-bootstrap/Collapse";
import { FaAngleDown } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";
import { useEffect } from "react";
import { profileUpdateApi } from "../services/AllApi";
import { serverURL } from "../services/serverURL";
import { toast } from "react-toastify";
import { usernameContext } from "../context/Context";

function Profile() {
  const [open, setOpen] = useState(false);

  const [profileDetails, setProfileDetails] = useState({
    username: "",
    email: "",
    password: "",
    profileImage: "",
    phone: "",
  });

  const[refresh,setRefresh] = useState({})

  const {setUpdateUsername} = useContext(usernameContext)

  const [url,setUrl] = useState("")

  const [existingImg,setExistingImg] = useState("")


  const updateProfile = async () => {

    const {username,email,password,profileImage,phone} = profileDetails

    const reqBody = new FormData()

    reqBody.append("username",username)
    reqBody.append("email",email)
    reqBody.append("password",password)
    reqBody.append("phone",phone)

    url
    ?reqBody.append("profileImage",profileImage)
    :reqBody.append("profileImage",existingImg)

    const id = JSON.parse(sessionStorage.getItem("existingUser"))._id

    console.log(id);
    

    const token = JSON.parse(sessionStorage.getItem("token"));



       if(token){

     const reqHeader = {

      "Content-Type" : "multipart/form-data",
      "Authorization" : `Bearer ${token}`
      }

      try{

        const result = await profileUpdateApi(id,reqBody,reqHeader)

    if(result.status>=200 && result.status<300){

      setUpdateUsername(result.data)
      toast.success("profile updated successfully")
      sessionStorage.setItem("existingUser",JSON.stringify(result.data))
      setRefresh(result.data)
      
    }
    else{

      console.log("error");
      
    }

      }catch (error) {
      
      console.log(error);
      
    }

    }
      
  };


  useEffect(() => {
    if (sessionStorage.getItem("existingUser")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"));

      setProfileDetails({
        ...profileDetails,
        username: user.username,
        email: user.email,
        password: user.password,
        phone: user.phone,
      });

      setExistingImg(user.profileImage)
    }
  },[refresh]);

  useEffect(()=>{

    if(profileDetails.profileImage){

      const preview = URL.createObjectURL(profileDetails.profileImage)

      setUrl(preview)
    }
  },[profileDetails.profileImage])

console.log(profileDetails);

  

  return (
    <>
      <div
        className="profile shadow py-4 px-5"
        style={{ borderRadius: "10px" }}
      >
        <div className="container d-flex justify-content-between mb-4">
          <h4>Profile</h4>

          <Button
            variant="outline-dark"
            onClick={() => setOpen(!open)}
            aria-controls="example-collapse-text"
            aria-expanded={open}
          >
            {!open ? (
              <FaAngleDown style={{ width: "20px", height: "20px" }} />
            ) : (
              <FaAngleUp style={{ width: "20px", height: "20px" }} />
            )}
          </Button>
        </div>

        <Collapse in={open}>
          <div id="example-collapse-text">
            <div className="d-flex flex-column justify-content-center">
              <label htmlFor="pic">
                <img src={url?url:existingImg?`${serverURL}/uploads/${existingImg}`:Profilepic} alt="" width={'100%'} height={'100%'} style={{borderRadius:'250px'}}/>
              </label>

              <input type="file" style={{ display: "none" }} id="pic" onChange={(e)=>setProfileDetails({...profileDetails,profileImage:e.target.files[0]})} />

              <input
                type="text"
                placeholder="username"
                className="form-control my-2"
                onChange={(e)=>setProfileDetails({...profileDetails,username:e.target.value})}
                value={profileDetails.username}
              />

              <input
                type="text"
                placeholder="mobile number"
                className="form-control my-2"
                onChange={(e)=>setProfileDetails({...profileDetails,phone:e.target.value})}
                value={profileDetails.phone}
              />

              <Button variant="primary" className="my-2" onClick={updateProfile} >
                Update
              </Button>
            </div>
          </div>
        </Collapse>
      </div>
    </>
  );
}

export default Profile;
