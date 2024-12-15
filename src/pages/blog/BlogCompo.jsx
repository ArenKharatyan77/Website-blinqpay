import React from "react";
import style from "./Blog.module.css";

const BlogCompo = ({ isLargeMargin }) => {
  return (
    <div
      className={style.parentBlock}
      style={{ marginBottom: isLargeMargin ? '120px' : '45px' }} // Увеличиваем маргин, если isLargeMargin true
    >
      <div className={style.blockImage}>
        <img src="./assets/shadow2.png" alt="" />
      </div>
      <div className={style.classAbout}>
        <span className={style.spanes}>13.02.2022</span>
        <h3 className={style.heading}>Новый формат сеансов</h3>
        <p className={style.paragh}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget massa
          vitae tempus at pretium lacus viverra. Vitae libero vivamus quis enim
          quam vitae dictumst nulla duis. Sed nisl nibh et morbi tristique
          suspendisse morbi. Consequat facilisi tortor consectetur magnis odio.
          Risus, aenean tortor cras consectetur lacus, ut erat ac et. Fermentum
          aliquam ac egestas eget risus a. Maecenas sed pellentesque bibendum
          vitae at praesent sed. Amet pretium arcu gravida arcu ut dui sem quis
          id. Tristique in leo donec proin odio eget. Neque ut in egestas lacus
          sit nunc, nec. Proin mattis augue sit leo sagittis nam id accumsan.
          Pulvinar nunc fermentum vulputate ultrices pulvinar sed ultrices quis.
        </p>
        <button className={style.spanes}>Читать статью</button>
      </div>
    </div>
  );
};

export default BlogCompo;
