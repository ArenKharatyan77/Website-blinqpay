import React from "react";
// import "./Home.css"
import styles from "./Home.module.css";
import Women from "../../components/womenSvim/Women";
import CustomTitle from "../../components/title/CustomTitle";
import ControlledCarousel from "../../components/carousel/ControlledCarousel";
import HomeSection2 from "../../components/home-section2/HomeSection2";
import Price from "../../components/price/Price";
import HomeSection3 from "../../components/mapAndAbout/HomeSection3";
import Footer from "../../components/footer/Footer";

const Home = () => {
  const titleProps = {
    fontSize: "24px",
    fill: "white",
  };

  return (
    <main className={styles.main}>
      <div className={styles.section1}>
        <div className={styles.backImage}>
          <CustomTitle {...titleProps}>Укрепление здоровья</CustomTitle>
          <h1 className={styles.heading}>Акватерапия RitmStyle</h1>
        </div>
      </div>
      <div className={styles.section2}>
        <CustomTitle>Сеансы RitmStyle</CustomTitle>
        <Women />
        <CustomTitle>Отзывы</CustomTitle>
        <ControlledCarousel />
        <CustomTitle>Об RitmStyle</CustomTitle>
        <HomeSection2 />
        <CustomTitle>Стоимость сеансов</CustomTitle>
        <Price />
        <HomeSection3 />
        <Footer />
      </div>
    </main>
  );
};

export default Home;
