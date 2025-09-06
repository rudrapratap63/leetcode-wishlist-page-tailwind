import { Check, CircleX, Filter } from 'lucide-react'
import React from 'react'

function Problem({id, title, difficulty, index}){
   const okay = index % 2 == 0;
   return(
      <div className={`flex p-3 px-5 m-3 my-0.5 rounded-lg ${okay ? "bg-[#272727]" : "bg-primary"} justify-between items-center`}>
         <div className='flex gap-3 items-center text-white'>
            <Check size={16} color='green' />
            <h3 className='font-semibold'>{id}. {title}</h3>
         </div>
         <h3 className='text-[#1cbab9] '>{difficulty}</h3>
      </div>
   )
}

function QuestionList() {
   const problems = [
   { id: 14, title: "Longest Common Prefix", difficulty: "Easy" },
   { id: 217, title: "Contains Duplicate", difficulty: "Easy" },
   { id: 125, title: "Valid Palindrome", difficulty: "Easy" },
   { id: 26, title: "Remove Duplicates from Sorted Array", difficulty: "Easy" },
   { id: 66, title: "Plus One", difficulty: "Easy" },
   { id: 136, title: "Single Number", difficulty: "Easy" }
   ];

   return (
      <div className='bg-primary py-2 lg:w-[60%]` pb-10'>
         <div className='flex items-center m-4 gap-2'>
            <button className='flex items-center p-1.5 px-4 rounded-4xl bg-white space-x-2'>
               <Filter strokeWidth={3} size={18} />
               <p className='font-bold'>Filter</p>
            </button>
            <button className='flex items-center p-1.5 px-4 rounded-4xl border-1 border-[#383838] bg-black space-x-2'>
               <p className='font-bold text-white'>Easy</p>
               <CircleX color='gray' strokeWidth={3} size={18} />
            </button>
         </div>
         <div className='flex flex-col bg-primary'>
            {problems.map((ele, index) => (
               <Problem key={index} id={ele.id} title={ele.title} index={index} difficulty={ele.difficulty} />
            ))}
         </div>
    </div>
  )
}

export default QuestionList