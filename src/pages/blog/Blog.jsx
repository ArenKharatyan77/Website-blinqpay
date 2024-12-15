import React from "react";
import Footer from "../../components/footer/Footer";
import style from './Blog.module.css'
import CustomTitle from "../../components/title/CustomTitle";
import BlogCompo from "./BlogCompo";

const Blog = () => {
  return (
    <div className={style.blog}>
      <CustomTitle>Блог</CustomTitle>
      <BlogCompo isLargeMargin={false} />
      <BlogCompo isLargeMargin={true} />
      <Footer currentPage={"news" || "sessions" || "blog"} />
    </div>
  );
};

export default Blog;
