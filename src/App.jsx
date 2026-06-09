import { useEffect, useState } from "react"
import { ThemeProvider } from "./context/Theme"
import ThemeBtn from "./components/ThemeBtn"
import Card from "./components/Card"


function App() {
  const [themeMode, setThemeMode] = useState("light")

  const darkMode = () =>{
    setThemeMode("dark")
  }
  const lightMode = () =>{
    setThemeMode("light")
  }

  useEffect (() => {
    document.querySelector('html').classList.remove("light", "dark")
    document.querySelector('html').classList.add(themeMode)
  } ,[themeMode])

  return (

    <ThemeProvider value={{themeMode, darkMode, lightMode}}>      
    <div className="flex flex-wrap min-h-screen items-center bg-slate-500">
        
        <div className="w-full">
          <h1 className="text-center text-3xl font-bold mb-8 text-gray-900">Theme Switcher</h1>
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">

            <ThemeBtn />

          
          </div>

          <div className="w-full max-w-sm mx-auto">

            <Card />
          </div>
        </div>
      </div>
    </ThemeProvider>

  )
}

export default App
