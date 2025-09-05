import './App.css'
import Favorite from './components/Favorite'
import Navbar from './components/Navbar'
import QuestionList from './components/QuestionList'

function App() {

  return (
    <>
      <div className='h-screen bg-primary'>
        <Navbar />
        <Favorite />
        <QuestionList />
      </div>
    </>
  )
}

export default App
