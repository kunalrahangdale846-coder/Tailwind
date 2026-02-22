import React from 'react'

const App = () => {
  return (
    <div>
      {/* navbar starts here */}

      <nav className='w-full bg-indigo-50 flex justify-between px-3.4 md:p-4 items-center'>
        <div className='text-2xl text-indigo-700 font-bold'>tailwind design</div>
        <ul className='md:flex gap-4 hidden'>
          <li className='mx-[10px] cursor-pointer'>Home</li>
          <li className='mx-[10px] cursor-pointer'>About</li>
          <li className='mx-[10px] cursor-pointer'>Contact us</li>
        </ul>
        <div className='hidden md:block px-2 py-2 bg-blue-700 text-taupe-50 rounded-2xl font-bold cursor-pointer'>
          Login/Signup
        </div>
        <div className='md:hidden px-2 font-bold text-2xl'>
          <a href="#" >&#8801;</a>
        </div>
      </nav>

      {/* navbar ends here */}

      {/* image stars here */}
      <header className='w-full h-auto flex justify-center'>
        <img className='hidden md:block' src="https://wallpapers.com/images/featured/laptop-lock-screen-uw0fp1hrb6fstj21.jpg" alt="" />
        <img className='md:hidden w-full h-fit' src="https://wallpapers.com/images/high/tasmania-mount-field-waterfalls-q19gepduhl3wx9u9.webp" alt="" />
      </header>
      {/* image stops here */}

      {/* Our Student Section  */}
      <div className='h-auto flex flex-wrap flex-col items-center text-center p-5'>
        <div className='w-full h-auto flex flex-wrap flex-col items-center'>
          <p className='font-bold text-indigo-400 text-2xl md:text-3xl'>"Pure Hardwork , No Shortcuts!"</p>
        </div>
        <div className='w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-12 '></div>
        <div className='w-full flex flex-wrap justify-evenly'>
          <div className='flex flex-col justify-center items-center'>
            <img src="https://img.freepik.com/free-vector/online-school-platform-abstract-concept-illustration-homeschooling-online-education-platform-digital-classes-virtual-courses-lms-school_335657-3486.jpg?semt=ais_hybrid&w=740&q=80"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'>600+</p>
            <p className='text-gray-400 font-medium'>Different Courses</p>
          </div>
          <div className='flex flex-col justify-center items-center'>
            <img src="https://i.pinimg.com/736x/60/26/9a/60269a70ffc5f468ee0b61d0723203ed.jpg"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'>70000+</p>
            <p className='text-gray-400 font-medium'>Students Enrolled</p>
          </div>
          <div className='flex flex-col justify-center items-center'>
            <img src="https://img.freepik.com/free-vector/online-school-platform-abstract-concept-illustration-homeschooling-online-education-platform-digital-classes-virtual-courses-lms-school_335657-3486.jpg?semt=ais_hybrid&w=740&q=80"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'>10000+</p>
            <p className='text-gray-400 font-medium h-fit w-fit'>Successfull Transaction</p>
          </div>
        </div>
      </div>
  {/* our students section ends here */}
      <div className='h-auto flex flex-wrap flex-col items-center text-center p-5'>
        <div className='w-full h-auto flex flex-wrap flex-col items-center'>
          <p className='font-bold text-indigo-400 text-2xl md:text-3xl'>"Our Products"</p>
        </div>
        <div className='w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-12 '></div>
        <div className='w-full flex flex-wrap justify-evenly'>
          <div className='flex flex-col justify-center items-center w-50 border-amber-50 border-2 rounded-2xl '>
            <img src="https://templated-assets.s3.us-east-1.amazonaws.com/public/thumbnail/97d2bca7-9815-4947-bb9d-d7f7b7f3b082.webp"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'>Skills Lab</p>
            <p className='text-gray-400 font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
          <div className='flex flex-col justify-center items-center w-50'>
            <img src="https://play-lh.googleusercontent.com/7y6gd1TKP4skySj-zI3KUs9uw9bpC99EOQNKa6BefSUHzzesFpIex3pDXWCCDTYywLM"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'>Job Portal</p>
            <p className='text-gray-400 font-medium'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
          <div className='flex flex-col justify-center items-center w-50'>
            <img src="https://i.pinimg.com/736x/cf/90/1a/cf901a0eee793c82b504ad9e66e27832.jpg"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'></p>
            <p className='text-gray-400 font-medium h-fit w-fit'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
          </div>
          <div className='flex flex-col justify-center items-center w-50'>
            <img src="https://t3.ftcdn.net/jpg/02/04/52/72/360_F_204527293_o9ut8AIm2PaXQg22sSqLMH354X8weheJ.jpg"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'></p>
            <p className='text-gray-400 font-medium h-fit w-fit'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
          <div className='flex flex-col justify-center items-center w-50'>
            <img src="https://images.template.net/451624/Ribbon-Badge-Clipart-edit-online.png"className='w-23 rounded-full' alt="" />
            <p className='font-bold text-2xl text-white'></p>
            <p className='text-gray-400 font-medium h-fit w-fit'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
          </div>
        </div>
      </div>
      {/* Our Product section Complete */}
      {/* Our Footer section starts here */}
      <footer className='flex flex-col md:flex-row md:justify-between bg-blue-950 p-3 items-center md:items-baseline'>
        <div className='flex flex-col'>
            <p className='text-amber-50'>Email us:support@gmail.com</p>
            <img src="https://static.vecteezy.com/system/resources/thumbnails/013/195/638/small/premium-quality-badge-with-blue-and-gold-color-png.png" className='w-23 rounded-full' alt="" />
        </div>
        <div className='flex flex-col'>
            <div>
              <p className='text-3xl font-bold text-amber-50'>Skills</p>
              <p className='border-3 rounded-2xl border-yellow-400 w-40'></p>
            </div>
            <div>
              <p className='text-white'>About us</p>
              <p className='text-white'>FAQs</p>
              <p className='text-white'>Primary Policy</p>
            </div>
          </div> 
        <div className='flex flex-col '>
            <div>
              <p className='text-3xl font-bold text-amber-50'>Products</p>
              <p className='border-3 rounded-2xl border-yellow-400 w-40'></p>
            </div>
            <div>
              <p className='text-white'>Skills Lab</p>
              <p className='text-white'>job Portal</p>
              <p className='text-white'>Experience Portal</p>
              <p className='text-white'>Become an Affiliate</p>
              <p className='text-white'>Hall of Fame</p>
            </div>
        </div>
        <div className='flex flex-col items-center`'>
            <div>
              <p className='text-3xl font-bold text-amber-50'>Links</p>
              <p className='border-3 rounded-2xl border-yellow-400 w-40'></p>
            </div>
            <div>
              <p className='text-white'>Discord Channel</p>
              <p className='text-white'>Youtube</p>
              <p className='text-white'>Careers</p>
            </div>
        </div>
      </footer>  
    </div>
  )
}

export default App
