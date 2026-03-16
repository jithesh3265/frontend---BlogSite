import React, { useContext, useEffect, useState } from "react";
import Editblog from "./Editblog";
import Addblog from "./Addblog";
import { deleteBlogsApi, getBlogsApi } from "../services/AllApi";
import { addResponseContext, updateResponseContext, usernameContext } from "../context/Context";
import { MdDelete } from "react-icons/md";
import { toast} from "react-toastify";

function Myblog() {
  const [username, setUsername] = useState("");

  const [myBlogs, setMyBlogs] = useState([]);

  const [deleteStatus, setDeleteStatus] = useState(false);

  const { addResponse } = useContext(addResponseContext);

  const {updateResponse} = useContext(updateResponseContext)

  const {updateUsername} = useContext(usernameContext)

  const getUserBlogs = async () => {
    const token = JSON.parse(sessionStorage.getItem("token"));

    const header = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const result = await getBlogsApi(header);

    setMyBlogs(result.data);
  };

  console.log(myBlogs);

  const handleDelete = async (id) => {
    const result = await deleteBlogsApi(id);

    if (result.status == 200) {
      toast.success("Blog deleted successfully");
      setDeleteStatus(true);
    } else {
      toast.warning("Something went wrong");
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("existingUser")) {
      setUsername(JSON.parse(sessionStorage.getItem("existingUser")).username);
    }
    setDeleteStatus(false);
    getUserBlogs();
  }, [addResponse, deleteStatus,updateResponse,updateUsername]);

  return (
    <>
      <h3 className="mb-5">
        Welcome <span style={{ color: "red" }}>{username}</span>
      </h3>

      <div
        className="px-4 py-4  shadow w-100"
        style={{ backgroundColor: "aliceblue", borderRadius: "10px" }}
      >
        <div className="d-flex justify-content-between align-items-center w-100">
          <h4 style={{ color: "darkcyan", fontWeight: "600" }}>My Blogs</h4>
          <Addblog />
        </div>

        {myBlogs?.length > 0 ? (
          <div className="container my-3" style={{ borderRadius: "10px" }}>
            {myBlogs.map((item) => (
              <div className="bg-info mb-4 p-3 rounded shadow" key={item._id}>
                <div className="d-flex justify-content-between">
                  <h4 style={{ cursor: "pointer", fontWeight: "500" }}>
                    {item.title}
                  </h4>

                  <div className="d-flex justify-content-between">
                    <Editblog blog = {item} />

                    <MdDelete
                      style={{
                        color: "red",
                        width: "20px",
                        height: "20px",
                        cursor: "pointer",
                      }}
                      className="ms-2"
                      onClick={() => handleDelete(item._id)}
                    />
                  </div>
                </div>

                <div
                  className="d-flex justify-content-between"
                  style={{ fontSize: "14px" }}
                >
                  <p>
                    <b>Author : </b>
                    {item.authorName}{" "}
                  </p>{" "}
                  {item.updatedAt? <p>updated At : {new Date(item.updatedAt).toLocaleString("en-GB")}</p>: <p>{new Date(item.createdAt).toLocaleDateString("en-GB")}</p>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p> No Blogs Added </p>
        )}
      </div>

      
    </>
  );
}

export default Myblog;
