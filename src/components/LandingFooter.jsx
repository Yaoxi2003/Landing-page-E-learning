import lightLogo from '../assets/img/logo-light.svg'

export default function LFooter() {
    return (
        <footer className='main-grid mt-15
                            py-6 
                            bg-[#13183F]'>
            <div className='main-row
                flex justify-between items-center'>
                <img src={lightLogo} alt="A logo" className='w-[80px]'/>
                <a href="" className='rounded-3xl py-2 px-6 
                                    bg-linear-to-t from-[#4851FF] to-[#F02AA6] text-white font-normal
                                    hover:opacity-70 transition duration-300'>Get Started</a>
            </div>
        </footer>
    )
}


