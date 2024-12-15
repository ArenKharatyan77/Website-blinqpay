import React from "react";
import style from "./Swim.module.css";
import OneSwimBlock from "./OneSwimBlock";

const SwimComponent = () => {
  return (
    <>
      <div className={style.swimBlockGlobal}>
        <OneSwimBlock />
        <OneSwimBlock />
        <OneSwimBlock />
        <OneSwimBlock />
        <OneSwimBlock />
        <OneSwimBlock />
      </div>
      
    </>
  );
};

export default SwimComponent;
