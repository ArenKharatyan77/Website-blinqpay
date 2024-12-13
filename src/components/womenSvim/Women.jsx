import React from "react";
import styles from "./Women.module.css";

const Women = () => {
  return (
    <div className={styles.parent}>
      <div className={styles.div1}>
        <img src="/assets/womenSvim.png" alt="Women Swim" />
        <p className={styles.title}>Стандартный RitmStyle</p>
      </div>
      <div className={styles.div2}>
        <img src="/assets/womenSvim2.png" alt="Women Swim" />
        <p className={styles.title}>Стандартный RitmStyle</p>
      </div>
      <div className={styles.div3}>
        <img src="/assets/womenSvim2.png" alt="Women Swim" />
        <p className={styles.title}>Стандартный RitmStyle</p>
      </div>
      <div className={styles.div4}>
        <img src="/assets/womenSvim2.png" alt="Women Swim" />
        <p className={styles.title}>Стандартный RitmStyle</p>
      </div>
      <div className={styles.div5}>
        <img src="/assets/womenSvim2.png" alt="Women Swim" />
        <p className={styles.title}>Стандартный RitmStyle</p>
      </div>
    </div>
  );
};

export default Women;
