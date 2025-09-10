import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NoDousForm from './NoDousForm.jsx'
import ExitInterview from './ExitInterview.jsx'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App/>
    <Routes>
       <Route path="/" element={<NoDousForm/>} />
        <Route path="/ExitInterview" element={<ExitInterview />} />
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
