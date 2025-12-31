import { Routes, Route } from 'react-router-dom'
import Header from "./components/header/Header"
import Home from "./components/pages/Home"
import Props from './components/pages/Props'
import { ThemeProvider } from './components/ContextApi/ThemeContext'
import ContextApi from './components/pages/Contextapi'
import { AuthProvider } from './components/ContextApi/AuthContext'
import ReduxDemo from './components/pages/ReduxDemo'

function App() {
  return (
    <AuthProvider>
    <ThemeProvider>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/props" element={<Props />} />
          <Route path="/contextapi" element={<ContextApi />} />
          <Route path="/reduxdemo" element={<ReduxDemo />} />
        </Routes>
      </div>
    </ThemeProvider>
    </AuthProvider>
  )
}

export default App
