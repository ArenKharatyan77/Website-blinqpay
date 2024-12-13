import React from "react";
// import "./Home.css"
import styles from "./Home.module.css";
import Women from "../../components/womenSvim/Women";

const Home = () => {
  return (
    <main>
      <div className="section1">
        <div className={styles.backImage}>
          <p className={styles.paragh}>Укрепление здоровья</p>
          <h1 className={styles.heading}>Акватерапия RitmStyle</h1>
        </div>
      </div>
      <div className="section2">
        <h2>Сеансы RitmStyle</h2>
        <div className="container">
          <Women/>
        </div>
      </div>
    </main>
  );
};

export default Home;
