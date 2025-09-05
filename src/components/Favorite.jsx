import { ArrowDown, ChevronDown, ChevronRight, GitFork, Lock, PanelLeft, PanelRight, Play } from 'lucide-react'
import React from 'react'
import favoriteImg from "../assets/default_favorite_cover.png"
function Favorite() {
  return (
    <div className='bg-secondary m-4 p-2 rounded-xl' >
      <button>
         <PanelLeft color='white' size={20}/>
      </button>
      <div className='flex flex-col items-center gap-2 m-4'>
         <img className='h-[80px] w-[80px] rounded-xl' src={favoriteImg} alt="" />
         <h1 className='text-white font-semibold text-3xl'>Favorite</h1>
         <div className='flex items-center space-x-1.5 text-sm text-white'>
            <p className=''>Sumana</p>
            <span className='mb-2 font-bold rounded-full'>.</span>
            <p>19 questions</p>
            <span className='mb-2 font-bold rounded-full'>.</span>
            <Lock size={16} />
            <p>Private</p>
            <ChevronDown className='mt-1' size={16} />
         </div>
         <div className='flex justify-between gap-3 items-center'>
            <button className='flex items-center p-2 px-4 cursor-pointer rounded-4xl gap-2 bg-white font-semibold'>
               <Play color='black' size={16} strokeWidth={4} />
               <p className=''>Practice</p>
            </button>
            <button className='flex justify-center items-center cursor-pointer p-2 rounded-full bg-[#383838]'>
               <GitFork color='white' />
            </button>
         </div>
      </div>
      <button className='flex items-center m-3 p-2 px-4 cursor-pointer bg-[#383838] rounded-lg text-white'>
         <p>Progress: <span className='font-semibold'>19</span> Solved </p>
         <ChevronRight className='mx-1' size={16} />
      </button>
    </div>
  )
}

export default Favorite