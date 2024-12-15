import React from "react";
import CustomTitle from "../../components/title/CustomTitle";
import SwimComponent from "./SwimComponent/SwimComponent";
import Footer from "../../components/footer/Footer";

const News = () => {
  return (
    <>
      <CustomTitle>Новости</CustomTitle>
      <SwimComponent/>
      <Footer currentPage={'news' || 'sessions' || 'blog'} />
    </>
  );
};

export default News;
