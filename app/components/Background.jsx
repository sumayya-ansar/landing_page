'use client'
import Image from 'next/image'
import { assets } from '../assets/assets'


export default function Background({ playStatus, heroCount }) {
  return (
    <>
      {playStatus ? (
        <video
          className="bg-fixed-fill fade-in1"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/video1.mp4" type="video/mp4" />

        </video>
      ) : (
        <div className="bg-fixed-fill">
          {heroCount === 0 && (
            <Image src={assets.image1} alt="" fill style={{ objectFit: 'cover' }} />
          )}
          {heroCount === 1 && (
            <Image src={assets.image2} alt="" fill style={{ objectFit: 'cover' }} />
          )}
          {heroCount === 2 && (
            <Image src={assets.image3} alt="" fill style={{ objectFit: 'cover' }} />
          )}
        </div>
      )}
    </>
  )
}
