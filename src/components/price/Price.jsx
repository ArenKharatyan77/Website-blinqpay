import React from "react";
import s from "./Price.module.css";
import OnlyPrice from "./OnlyPrice";

const Price = ({ about, price }) => {
  return (
    <div className={s.global}>
      <div className={s.flexis}>
        <OnlyPrice about="RitmStyle с погружением" price="1000р." />
        <OnlyPrice about="Абонемент на RitmStyle" price="5500р." />
        <OnlyPrice about="RitmStyle для пар" price="6000р." />
        <OnlyPrice about="RitmStyle для беременных" price="13500р." />
        <OnlyPrice about="RitmStyle +  фотосессия" price="11500р." />
      </div>
      <div className={s.thanksBlock}>
        <div className={s.onlyForImages}>
          <img src="./assets/thanks.png" alt="" />
        </div>
        <p>Подарочный сертификат</p>
      </div>
    </div>
  );
};

export default Price;
