import logo from '../assets/img/logo-dark.svg'

// position
// layout
// apperance

export default function LHeader() {
    return (
        <header className='main-grid
                            py-6'>
            <div className='main-row
             flex justify-between items-center'>
                <img src={logo} alt="A company Logo" className='w-[80px]'/>
                <a href="#" className='rounded-3xl py-2 px-6 
                                        bg-[#13183F] text-white font-normal
                                        hover:bg-[#666CA3] transition duration-300'>Get Started</a>
            </div>
        </header>
    )
}

