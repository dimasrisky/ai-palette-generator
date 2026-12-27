import { Navbar } from '../components/Components'
import { Dot, Star, Arrow, Github } from '../assets/icons/Icons'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
        <div className={`w-full min-h-screen flex justify-center items-center bg-[url('/img/home-background.webp')] bg-center bg-cover bg-no-repeat`}>
            <Navbar />
            <div className='w-full max-w-[1250px] px-5 sm:px-8 flex flex-col items-center justify-center'>
                <div className='bg-primary-white bg-opacity-40 border-[0.9px] border-primary-white flex justify-center items-center px-[18px] py-[8px] rounded-[8px]'>
                    <div className='flex items-center gap-[12px] text-primary-white'>
                        <Dot />
                        <h4 className='text-[13px] sm:text-[14px] font-aeonik-bold'>AI Palettes Generator</h4>
                    </div>
                </div>
                <div className='w-full flex flex-col items-center'>
                    <div className='mt-[28px] sm:mt-[32px] flex items-center justify-center gap-[16px] sm:gap-[24px]'>
                        <Star style='fill-primary-white hidden sm:flex sm:w-[48px] lg:w-[60px] shrink-0' />
                        <h1 className='font-aeonik-bold text-[30px] leading-[1.15] text-primary-white drop-shadow-md sm:text-[42px] md:text-[52px] lg:text-[60px]'>Find Your Color Inspiration</h1>
                    </div>
                    <h4 className='mt-[14px] sm:mt-[18px] font-aeonik-regular font-normal text-[14px] leading-[1.7] sm:text-[16px] md:text-[18px] lg:text-[20px] text-primary-white max-w-[90%] sm:max-w-[620px] text-center'>Input your keywords, and let our generator create beautiful color combinations for your projects.</h4>
                    <div className='flex flex-wrap items-center justify-center gap-[16px] sm:gap-[24px] mt-[40px] sm:mt-[52px]'>
                        <Link to={'/form'}>
                            <div className='bg-primary-white bg-opacity-20 border-[0.9px] border-primary-white flex justify-center items-center w-[150px] h-[48px] md:w-[170px] md:h-[54px] lg:w-[184px] lg:h-[56px] rounded-[10px] transition-all duration-300 transform hover:bg-opacity-30 hover:scale-105'>
                                <div className='flex items-center gap-[2px] md:gap-[4px] text-primary-white'>
                                <h4 className='text-[14px] md:text-[16px] font-aeonik-bold'>Launch App</h4>
                                <Arrow style='w-[26px] md:w-[32px]' />
                                </div>
                            </div>
                        </Link>
                        <a href='https://github.com/dimasrisky/ai-palette-generator' target='_blank'>
                            <div className='bg-primary-white flex justify-center items-center w-[140px] h-[48px] md:w-[160px] md:h-[54px] lg:w-[170px] lg:h-[56px] rounded-[10px] transition-all duration-300 transform hover:bg-opacity-90 hover:scale-105'>
                                <div className='flex items-center gap-[8px] md:gap-[12px] text-primary-white'>
                                <Github style='w-[22px] md:w-[26px]' />
                                <h4 className='text-[14px] md:text-[16px] text-primary-black font-aeonik-bold'>View Github</h4>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}
