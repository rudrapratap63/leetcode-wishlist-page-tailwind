import { createContext, useEffect, useState } from 'react'
import './App.css'
import Favorite from './components/Favorite'
import Navbar from './components/Navbar'
import QuestionList from './components/QuestionList'
import Sidebar from './components/Sidebar'

export const SideBarContext = createContext();

function App() {
  const [expanded, setExpanded] = useState(window.innerHeight >= 1024)
  useEffect(()=>{
    const handleResize = () => {
      setExpanded(window.innerWidth >= 1024)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])
  return (
    <>
    <SideBarContext.Provider value={{expanded, setExpanded}} >
      <div className='h-screen bg-primary'>
        <Navbar />
        <div className={`flex flex-1 justify-center`}>

          {/* SideBar */}
          <div className='fixed top-0 left-0 h-screen shadow-lg z-50 transition-all duration-300'>
            <Sidebar/>
          </div>

          {/* Main contenet */}
          <main className=''>
            <div className='lg:flex lg:flex-row max-w-6xl mx-auto lg:mt-5 lg:px-4'>
              <Favorite />
              <QuestionList />
            </div>
          </main>
        </div>
      </div>
    </SideBarContext.Provider>
    </>
  )
}

export default App
