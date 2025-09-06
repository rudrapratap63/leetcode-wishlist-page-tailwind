import { ArrowDown, ChevronDown, ChevronRight, GitFork, Lock, PanelLeft, PanelRight, Play, RotateCcw, RotateCcwSquare } from 'lucide-react'
import React, { useContext } from 'react'
import favoriteImg from "../assets/default_favorite_cover.png"
import { SideBarContext } from '../App'

function ProgressBar(){
   return(
      <div className='m-4'>
         <div className='hidden lg:flex p-4 text-white justify-between items-center'>
            <p className='font-semibold'>Progress</p>
            <RotateCcw size={16} className='text-[#969696]' />
         </div>
         <div className='h-[176px] hidden rounded lg:flex px-4 space-x-2'>
            <div className='h-full w-40 rounded bg-[#333333]'>
               
            </div>
            <div className='flex flex-col space-y-1 items-center'>
               <div className='bg-[#333333] text-sm p-2.5    px-6 rounded'>
                  <p className='semibold text-[#22a8a7]' >Easy</p>
                  <p className='text-white text-xs fon-semibold'>11/11</p>
               </div>
               <div className='bg-[#333333] text-sm p-2.5    px-6 rounded'>
                  <p className='semibold text-[#22a8a7]' >Easy</p>
                  <p className='text-white text-xs fon-semibold'>11/11</p>
               </div>
               <div className='bg-[#333333] text-sm p-2.5    px-6 rounded'>
                  <p className='semibold text-[#22a8a7]' >Easy</p>
                  <p className='text-white text-xs fon-semibold'>11/11</p>
               </div>
            </div>
         </div>
      </div>
   )
}

function Favorite() {
   const {expanded, setExpanded} = useContext(SideBarContext); 
  return (
    <div className={`bg-secondary m-4 p-2 lg:w-[40%] rounded-xl ${expanded ? "lg:ml-60" : "lg:ml-15"}`} >
      <button className=' lg:hidden' onClick={() => setExpanded(curr => !curr)}>
         {!expanded && <PanelLeft color='white' size={20}/> }
      </button>
      <div className='flex flex-col items-center lg:items-start lg:gap-3 gap-2 m-4'>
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
      <button className='flex items-center lg:hidden m-3 p-2 px-4 cursor-pointer bg-[#383838] rounded-lg text-white'>
         <p>Progress: <span className='font-semibold'>19</span> Solved </p>
         <ChevronRight className='mx-1' size={16} />
      </button>
      <hr className='invisible px-4 mt-6 lg:visible text-[#3c3b3b]' />
      <ProgressBar />
    </div>
  )
}

export default Favorite