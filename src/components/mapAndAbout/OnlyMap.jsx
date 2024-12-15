import React from "react";
import s from './HomeSection3.module.css'

const OnlyMap = () => {
  return (
    <div className={s.map}>
      <iframe className={s.map2}
        style={{ borderRadius: "10px" }}
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d807.1402503980199!2d30.299110466339368!3d59.90714738339351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4696378cc74a65ed%3A0x6dc7673fab848eff!2z0KHQsNC90LrRgi3Qn9C10YLQtdGA0LHRg9GA0LMsINCg0L7RgdGB0LjRjw!5e0!3m2!1sru!2sam!4v1734133341331!5m2!1sru!2sam"
        width="600"
        height="700"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map"
      ></iframe>
    </div>
  );
};

export default OnlyMap;
