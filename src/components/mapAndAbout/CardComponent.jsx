import React from "react";
import s from "./HomeSection3.module.css"

const CardComponent = ({cord,street,message,butt}) => {
  return (
    <div className={s.parentBlock}>
      <h3>Бассейн WorkClass</h3>
      <div className={s.compo}>
        <div><img src='./assets/Vector.png' alt="" /></div>
        <p>{cord}</p>
      </div>
      <div className={s.compo}>
        <div><img src="./assets/Vector2.png" alt="" /></div>
        <p>{street}</p>
      </div>
      <div className={s.compo}>
        <div><img src="./assets/Vector3.png" alt="" /></div>
        <p>{message}</p>
      </div>
      <button className={s.customButton}>{butt}</button>
    </div>
  );
};

export default CardComponent;
