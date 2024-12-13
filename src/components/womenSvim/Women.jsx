import React from "react";
import styles from "./Women.module.css";

const Women = ({children}) => {
  return (
      <div className={styles.cardBig}>
        <img src="/assets/womenSvim.png" alt="Women Swim" />
        <div className={styles.posAbs}>
            <p>{children}</p>
        </div>
      </div>
  );
};

export default Women;
