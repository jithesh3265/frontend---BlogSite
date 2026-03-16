import React, { useContext } from "react";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { MdAdd } from "react-icons/md";
import { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { blogAddApi } from "../services/AllApi";
import { addResponseContext } from "../context/Context";

function Addblog() {
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
    handleClose1();
  };
  const handleShow = () => setShow(true);

  const [imgUrl, setImgUrl] = useState("");

  const [blogDetails, setBlogDetails] = useState({
    title: "",
    authorName: "",
    category: "",
    description: "",
    blogImg: "",
  });

  const {setAddResponse} = useContext(addResponseContext)

  const filehandle = (e) => {
    // console.log(e.target.files[0]);

    setBlogDetails({ ...blogDetails, blogImg: e.target.files[0] });
  };

   

  console.log(blogDetails);



  const handleAdd = async () => {
    const { title, authorName, category, description, blogImg } = blogDetails;


    if (!title || !authorName || !category || !description || !blogImg) {
      toast.info("Please fill all the fields");
    } else {
      const reqBody = new FormData();

      reqBody.append("title", title);
      reqBody.append("authorName", authorName);
      reqBody.append("category", category);
      reqBody.append("description", description);
      reqBody.append("blogImg", blogImg);

      const token = JSON.parse(sessionStorage.getItem("token"));

      if (token) {

        const reqHeader = {

          'Content-Type':'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }

        const result = await blogAddApi(reqBody,reqHeader)

        console.log(result);
        

        if(result.status>= 200 && result.status<300){

          setAddResponse(result.data)
          toast.success("Blog added successfully")
          handleClose1()
        }
        else{

          toast.error('Something went wrong')
          handleClose1()
        }
      }
      else{

        toast.warning('Please login')
      }
    }
  };

  const handleClose1 = () => {
    setBlogDetails({
      title: "",
      authorName: "",
      category: "",
      description: "",
      blogImg: "",
    });

    setImgUrl("");
  };

  

  useEffect(() => {
    if (blogDetails.blogImg) {
      const url = URL.createObjectURL(blogDetails.blogImg);

      setImgUrl(url);
    }
  }, [blogDetails.blogImg]);

  return (
    <>
      <Button variant="primary py-2" onClick={handleShow}>
        <MdAdd style={{ width: "20px", height: "20px" }} />
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Blog...</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-1"></div>

            <div className="col-md-5">
              <input
                type="file"
                id="blogimg"
                style={{ display: "none" }}
                onChange={(e) => filehandle(e)}
              />
              <label htmlFor="blogimg">
                <img
                  src={
                    imgUrl
                      ? imgUrl
                      : "https://cdn-icons-png.flaticon.com/512/2716/2716054.png"
                  }
                  alt=""
                  style={{ width: "100%", height: "100%", cursor: "pointer" }}
                />
              </label>
            </div>

            <div className="col-md-5">
              <div className="d-flex justify-content-center flex-column">
                <input
                  type="text"
                  placeholder="blog title"
                  className="form-control my-1"
                  onChange={(e) =>
                    setBlogDetails({ ...blogDetails, title: e.target.value })
                  }
                  value={blogDetails.title}
                />

                <input
                  type="text"
                  placeholder="author name"
                  className="form-control my-1"
                  onChange={(e) =>
                    setBlogDetails({
                      ...blogDetails,
                      authorName: e.target.value,
                    })
                  }
                  value={blogDetails.authorName}
                />

                <input
                  type="text"
                  placeholder="Category"
                  className="form-control my-1"
                  onChange={(e) =>
                    setBlogDetails({ ...blogDetails, category: e.target.value })
                  }
                  value={blogDetails.category}
                />

                <textarea
                  type="text"
                  placeholder="Description"
                  className="form-control my-1"
                  rows={10}
                  onChange={(e) =>
                    setBlogDetails({
                      ...blogDetails,
                      description: e.target.value,
                    })
                  }
                  value={blogDetails.description}
                ></textarea>
              </div>
            </div>

            <div className="col-md-1"></div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose1}>
            Clear
          </Button>
          <Button variant="success" onClick={handleAdd}>
            Add Blog
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer theme="light" autoClose={2000} position="top-left" />
    </>
  );
}

export default Addblog;
