'use client'

import { HeroBannerProps } from '@/features/about/types/about.types'
import HeroBanner from '@/components/banner/Herobanner'
import WhyChooseSection from '@/features/home/components/WhyChooseSection'
import MissionVisionSection from '@/features/about/components/MissionVisionSection'
import { MISSION_VISION_DATA } from '@/features/about/constants/missionVision.constants'
import StatsSection from '@/features/about/components/Statssection'

const AboutPage = () => {
  const heroBannerProps: HeroBannerProps = {
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
    imageAlt: 'About Us Hero',
    title: 'Redefining the Way You Stay',
    subtitle: 'At Goodweeks, we connect travelers with exceptional stays that combine comfort, elegance, and unforgettable experiences.',
    ctaLabel: 'Explore Stays',
    onCtaClick: () => console.log('Explore stays clicked'),
    className: 'h-[300px]'
  }

  return (
    <div className='max-w-7xl py-5 mx-auto sm:px-6 lg:px-8 mb-12'>
      <HeroBanner {...heroBannerProps} />
      <MissionVisionSection items={MISSION_VISION_DATA} className="py-16" />
      <StatsSection />
      <WhyChooseSection />
    </div>
  )
}

export default AboutPage