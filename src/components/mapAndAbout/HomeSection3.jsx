import React from "react";
import OnlyMap from "./OnlyMap";
import CardComponent from "./CardComponent";
import s from './HomeSection3.module.css'

const HomeSection3 = () => {
  return (
    <div className={s.flexBlock}>
      <OnlyMap />
      <div>
        <CardComponent butt={'Записаться на сеанс'} message={'Запись по договоренности'} street={'м. Спасская'} cord={'Невский 140'}/>
        <CardComponent butt={'Записаться на сеанс'} message={'Запись по договоренности'} street={'м. Крестовский остров'} cord={'Невский 3-й проезд Иванова'}/>
      </div>
    </div>
  );
};

export default HomeSection3;
