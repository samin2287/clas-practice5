import React from 'react'

const ChooseUs = () => {
  return (
    <div className='container'>


        <div>


<div>
<div className='flex  flex-col gap-3 justify-center items-center'><h2 className='font-semibold text-4xl text-gray-800'>Why Choose US?</h2>
<p className='text-md text-gray-500'>Organic food is grown without the use of synthetic chemicals</p></div>


</div>

<div className=' mt-20 grid grid-cols-1 md:grid-cols-3 gap-4'>

<div className='flex flex-col py-10 bg-gray-100 rounded-2xl p-5 items-center justify-center'><img src="/public/Icon1.png" alt="icon" />
<h2 className=' py-3 text-xl font-semibold text-gray-700 capitalize'>Live Order</h2>
<p className='text-md text-gray-500 capitalize'>Place your online Order easily <br /> and get the food instantly</p>

</div>
<div className='flex flex-col py-10 bg-gray-100 rounded-2xl p-5 items-center justify-center'><img src="/public/Icon.png" alt="icon" />
<h2 className=' py-3 text-xl font-semibold text-gray-700 capitalize'>Easy to order</h2>
<p className='text-md text-gray-500 capitalize'>foods include fresh produce,<br /> meats as well as processed</p>

</div>
<div className='flex flex-col py-10 bg-gray-100 rounded-2xl p-5 items-center justify-center'><img src="/public/Icon2.png" alt="icon" />
<h2 className=' py-3 text-xl font-semibold text-gray-700 capitalize'>100% Organic</h2>
<p className='text-md text-gray-500 capitalize'>Organic food is grown without <br /> the use of synthetic chemicals</p>

</div>

</div>



<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-5  sm:px-0'>

<div className='flex flex-col justify-center items-center px-5 py-8 bg-gray-100 rounded-2xl'>

<h2 className='font-extrabold text-4xl'>40+</h2>
<p className='pt-5 text-md text-gray-500'>Food Partners</p>

</div>
<div className='flex flex-col justify-center items-center px-5 py-8 bg-gray-100 rounded-2xl'>

<h2 className='font-extrabold text-4xl'>459+</h2>
<p className='pt-5 text-md text-gray-500'>Trusted Clients</p>

</div>
<div className='flex flex-col justify-center items-center px-5 py-8 bg-gray-100 rounded-2xl'>

<h2 className='font-extrabold text-4xl'>12k+</h2>
<p className='pt-5 text-md text-gray-500'>Order Online</p>

</div>
</div>

        </div>
      
    </div>
  )
}

export default ChooseUs
