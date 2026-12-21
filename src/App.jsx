import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from "./components/layout/Header.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
 <div className="app-container">

            <Header />

            <div className="app-body">
                <Sidebar />
                <Dashboard />
            </div>

        </div>
  )
}

export default App
