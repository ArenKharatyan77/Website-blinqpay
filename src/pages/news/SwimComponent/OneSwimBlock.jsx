import React from 'react'
import style from "./Swim.module.css"


const OneSwimBlock = () => {
  return (
    <div className={style.block1}>
        <img className={style.images} src="./assets/swimBlock.png" alt="" />
        <span className={style.spanes}>13.02.2022</span>
        <p className={style.paragh}>Новый формат сеансов</p>
    </div>
  )
}

export default OneSwimBlock