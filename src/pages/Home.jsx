import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../sections/Hero'
import Features from '../sections/Features'
import Pricing from '../sections/Pricing'
import Faq from '../sections/Faq'
import Testimonials from '../sections/Testimonials'
import Demo from '../sections/Demo'

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Faq />
      <Testimonials />
      <Demo />
      <section className="container pb-24">
        <div className="rounded-[2rem] border-2 border-s3 bg-g7 p-8 md:p-12 text-center">
          <p className="caption text-p2">Enterprise Upgrade</p>
          <h2 className="h5 mb-4">Explore 30 Enterprise SaaS Pages</h2>
          <p className="body-3 text-p4 mb-6 max-w-2xl mx-auto">
            Use the new enterprise hub to browse every page, organized by business
            category with a route-compatible structure.
          </p>
          <Link to="/enterprise" className="base-bold text-p1">
            Open Enterprise Hub
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
