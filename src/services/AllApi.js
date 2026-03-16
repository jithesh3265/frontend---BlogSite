import { CommonApi } from "./CommonApi";
import { serverURL } from "./serverURL";

export const registerApi = async (reqBody) => {
  return await CommonApi("POST", `${serverURL}/register`, reqBody, "");
};

export const loginApi = async (reqBody) => {
  return await CommonApi("POST", `${serverURL}/login`, reqBody, "");
};

export const blogAddApi = async (reqBody, reqHeader) => {
  return await CommonApi("POST", `${serverURL}/AddBlog`, reqBody, reqHeader);
};

export const getHomeBlogApi = async () => {
  return await CommonApi("GET", `${serverURL}/homeBlog`, "", "");
};

export const getAllBlogsApi = async (searchKey) => {

  return await CommonApi("GET", `${serverURL}/Blogs?search=${searchKey}`, "", "",)
}

export const getBlogsApi = async (reqHeader) => {

  return await CommonApi("GET", `${serverURL}/userBlogs`, "", reqHeader)
}

//delete Blog

export const deleteBlogsApi = async (id) => {

  return await CommonApi('DELETE', `${serverURL}/delete_userBlogs/${id}`, {}, "")
}



// edit blog


export const editBlogApi = async (id, reqBody, reqHeader) => {

  return await CommonApi('PUT', `${serverURL}/edit_blog/${id}`, reqBody, reqHeader)
}

//profile

export const profileUpdateApi = async (id, reqBody, reqHeader) => {

  return await CommonApi("PUT", `${serverURL}/edit_profile/${id}`, reqBody, reqHeader)
}