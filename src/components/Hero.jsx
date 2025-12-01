import BgHeroDesktop from '../assets/img/image-hero-desktop@2x.png'
import heroMobile from '../assets/img/image-hero-mobile.png'
import heroTablet from '../assets/img/image-hero-tablet.png'

export default function Hero() {
    return (
        <section className='main-grid'>

            <div className='main-row
                            py-12 sm:grid sm:grid sm:grid-cols-2 sm:gap-4 sm:items-center'>

                <div className='flex flex-col items-start gap-6 
                                lg:max-w-[460px] mb-8 sm:mb-0'>
                    <h2 className='text-[#13183F] text-4xl font-bold 
                                    lg:text-5xl'>Maximize skill, minimize budget</h2>
                    <p>Our modern courses across a range of in-demand skills will give you the 
                    knowledge you need to live the life you want.</p>
                    <button className='rounded-3xl py-2 px-6 cursor-pointer
                                        bg-linear-to-b from-[#FF6F48] to-[#F02AA6] text-white font-normal
                                        hover:opacity-70 transition duration-300'>Get Started</button>
                </div>

                <div className='min-h-[300px] relative lg:min-h-[500px]'>
                    <img src={heroMobile} alt="A woman was drinking the coffee" className='w-full object-cover sm:hidden'/>
                    <img src={heroTablet} alt="A woman was drinking the coffee" className='absolute -top-35 -right-50 min-w-120 object-cover hidden sm:block lg:hidden'/>
                    <img src={BgHeroDesktop} alt="A woman was drinking the coffee" className='hidden absolute -z-10 -top-50 -right-70
                                                                                            w-full min-w-200 object-cover lg:block'/>
                </div>
            </div>

        </section>
    )
}

