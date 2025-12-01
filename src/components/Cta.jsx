import animation from '../assets/img/icon-animation.svg'
import iconBusiness from '../assets/img/icon-business.svg'
import iconCrypto from '../assets/img/icon-crypto.svg'
import iconDesign from '../assets/img/icon-design.svg'
import iconPhoto from '../assets/img/icon-photography.svg'

export default function Cta() {
    return (
        <section className='main-grid mt-8
                            py-6'>
            <div className='main-row sm:grid sm:grid-cols-2 sm:gap-x-[24px] sm:gap-y-[32px] lg:grid-cols-3 lg:gap-x-[24px] lg:gap-y-[56px]
                            flex flex-col gap-10'>
                
                <div className='w-full
                                rounded-xl p-5 sm:flex sm:justify-center sm:items-center
                                bg-linear-to-t from-[#F02AA6] to-[#FF6F48]
                                '>
                    <p className='text-white font-semibold text-2xl'>Check out our most popular courses!</p>
                </div>

                <div className='rounded-xl py-10 px-4 flex flex-col gap-4 shadow-lg
                                sm:gap-8'>
                    <img src={animation} alt="Running" className='w-[56px] -mt-12'/>
                    <h3 className='text-[#13183F] text-[18px] font-bold'>Animation</h3>
                    <p className='max-w-[288px]'>Learn the latest animation techniques to create stunning motion 
                    design and captivate your audience.</p>
                    <a href="#" className='text-[#F74780] font-semibold
                                            hover:opacity-70 transition duration-300'>Get Started</a>
                </div>

                <div className='rounded-xl py-10 px-4 flex flex-col gap-4 shadow-lg
                                 sm:gap-8'>
                    <img src={iconDesign} alt="business" className='w-[56px] -mt-12'/>
                    <h3 className='text-[#13183F] text-[18px] font-bold'>Design</h3>
                    <p className='max-w-[288px]'>Create beautiful, usable interfaces to help shape the future of 
                    how the web looks.</p>
                    <a href="#" className='text-[#F74780] font-semibold
                                            hover:opacity-70 transition duration-300'>Get Started</a>
                </div>

                <div className='rounded-xl py-10 px-4 flex flex-col gap-4 shadow-lg
                                 sm:gap-8'>
                    <img src={iconPhoto} alt="camera" className='w-[56px] -mt-12'/>
                    <h3 className='text-[#13183F] text-[18px] font-bold'>Photography</h3>
                    <p className='max-w-[288px]'>Explore critical fundamentals like lighting, composition, and focus 
                    to capture exceptional photos.</p>
                    <a href="#" className='text-[#F74780] font-semibold
                                            hover:opacity-70 transition duration-300'>Get Started</a>
                </div>

                <div className='rounded-xl py-10 px-4 flex flex-col gap-4 shadow-lg
                                 sm:gap-8'>
                    <img src={iconCrypto} alt="design" className='w-[56px] -mt-12'/>
                    <h3 className='text-[#13183F] text-[18px] font-bold'>Crypto</h3>
                    <p className='max-w-[288px]'>All you need to know to get started investing in crypto. Go from beginner 
                    to advanced with this 54 hour course.</p>
                    <a href="#" className='text-[#F74780] font-semibold
                                            hover:opacity-70 transition duration-300'>Get Started</a>
                </div>

                <div className='rounded-xl py-10 px-4 flex flex-col gap-4 shadow-lg
                                 sm:gap-8'>
                    <img src={iconBusiness} alt="shopping bag" className='w-[56px] -mt-12'/>
                    <h3 className='text-[#13183F] text-[18px] font-bold'>Business</h3>
                    <p className='max-w-[288px]'>A step-by-step playbook to help you start, scale, and sustain your business 
                    without outside investment.</p>
                    <a href="#" className='text-[#F74780] font-semibold
                                            hover:opacity-70 transition duration-300'>Get Started</a>
                </div>
            </div>

        </section>
    )
}

