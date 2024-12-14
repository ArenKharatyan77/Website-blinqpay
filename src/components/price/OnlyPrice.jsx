import React from "react";
import s from "./Price.module.css";

const OnlyPrice = ({ about, price }) => {
  return (
    <div className={s.parent}>
      <div className={s.parentImage}>
        <img src="./assets/left.png" alt="" />
      </div>
      <p className={s.paragh}>{about}</p>
      <span className={s.span}>{price}</span>
    </div>
  );
};

export default OnlyPrice;
