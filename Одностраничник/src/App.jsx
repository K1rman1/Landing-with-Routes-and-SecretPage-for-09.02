import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage.jsx'
import SecretPage from './pages/SecretPage/SecretPage.jsx'
function App() {

  return (
    <>
    <Routes>
      <Route path="/" element = {<HomePage/>}/>
      <Route path="/secret" element = {<SecretPage/>}/>
    </Routes>
    </>
  )
}

export default App
