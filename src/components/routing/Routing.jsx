import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../../pages/home/Home'
import Session from '../../pages/session/Session'
import Reviews from '../../pages/Reviews'
import News from '../../pages/news/News'
import About from '../../pages/About'
import Blog from '../../pages/blog/Blog'

const Routing = () => {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/session' element={<Session/>} />
        <Route path='/reviews' element={<Reviews/>} />
        <Route path='/news' element={<News/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/blog' element={<Blog/>} />
    </Routes>
  )
}

export default Routing