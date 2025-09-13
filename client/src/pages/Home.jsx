import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import Bloglist from '../components/Bloglist'
import BlogCard from '../components/BlogCard'
import NewsLetter from '../components/NewsLetter'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar/>
      <Header/>
      <Bloglist/>
      <NewsLetter/>
      <Footer/>
    </>
  )
}
