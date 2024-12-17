import React from "react";
import Footer from "../../components/footer/Footer";
import CustomTitle from "../../components/title/CustomTitle";
import style from "./Session.module.css";

const Session = () => {
  return (
    <div className={style.session}>
      <CustomTitle>Новый формат сеансов</CustomTitle>
      <div className={style.formatBlock}>
        <div className={style.block1}>
          <span className={style.spanes}>13.02.2022</span>
          <h3 className={style.heading}>Новый формат сеансов</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget massa
            vitae tempus at pretium lacus viverra. Vitae libero vivamus quis
            enim quam vitae dictumst nulla duis. Sed nisl nibh et morbi
            tristique suspendisse morbi. Consequat facilisi tortor consectetur
            magnis odio. Risus, aenean tortor cras consectetur lacus, ut erat ac
            et. Fermentum aliquam ac egestas eget risus a. Maecenas sed
            pellentesque bibendum vitae at praesent sed. Amet pretium arcu
            gravida arcu ut dui sem quis id. Tristique in leo donec proin odio
            eget. Neque ut in egestas lacus sit nunc, nec. Proin mattis augue
            sit leo sagittis nam id accumsan. Pulvinar nunc fermentum vulputate
            ultrices pulvinar sed ultrices quis.
            <br />
            <br />
            Tempor facilisis tellus ac, odio. A amet congue tristique nibh
            malesuada lectus. Purus quam dapibus rhoncus iaculis amet tristique.
            Mattis fusce lorem fames mauris orci rhoncus, amet fringilla. Quis
            integer vitae at vitae urna etiam sed eu sit. Vitae turpis
            ullamcorper habitant fermentum aliquet volutpat.{" "}
          </p>
        </div>
        <div className={style.block2}>
          <img className={style.images} src="./assets/shadow.png" alt="" />
        </div>
      </div>
      <Footer currentPage={"news" || "sessions" || "blog"} />
    </div>
  );
};

export default Session;
