import React from 'react'
import Hero from './components/home/Hero'
import DiscoverCategories from './components/home/DiscoverCategories'
import PopularPackages from './components/home/PopularPackages'
import TravelSection from './components/home/TravelSection'

const page = () => {
  return (
    <div>
      <Hero />
      <DiscoverCategories />
      <PopularPackages />
      <TravelSection />
    </div>
  )
}

export default page
