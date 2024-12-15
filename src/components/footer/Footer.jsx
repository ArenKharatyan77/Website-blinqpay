import React from "react";
import styles2 from "./Footer.module.css";

const Footer = ({ currentPage }) => {
  return (
    <div className={`${styles2.footerBlock} ${currentPage === "news" || currentPage === "session" || currentPage === "session"? styles2.newsFooter : ""}`}>
      <div>
        <p>© 2018-2022 RitmStyle</p>
      </div>
      <div>
        <p>Сделано d-e-n.info</p>
      </div>
    </div>
  );
};

export default Footer;
