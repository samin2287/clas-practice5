import React from 'react'

const Banner = () => {
  return (
    <section className='mt-15'><div className='container'>
        <div className='  grid grid-cols-1 md:grid-cols-2'>
<div className='px-10 py-20'>
<h1 className='text-6xl pt-10 md:text-4xl lg:text-5xl sm:text-3xl xl:text-6xl  text-gray-800 font-semibold capitalize leading-20'>

    Just  <span className='text-green-500'>eat healthy</span> <br/> eat and food to live a <br/>healthier life
</h1>
<p className='text-gray-500 text-md pt-4'>Enjoy a healthy life by eating healthy foods <br/> that have extraordinary flavors that make <br /> your life healthier for today and in the future</p>

<button className='bg-green-700 text-xl font-bold px-6 py-2 text-white rounded-full mt-8'>Order now</button>

</div>
    <div><img src="/public/headerimg.png" alt="headerimg" /></div>
        </div>

    
      
    </div></section>
  )
}

export default Banner
