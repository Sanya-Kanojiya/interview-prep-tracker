import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={2500}
      theme="light"
      toastClassName="!rounded-2xl !border !border-[#e7dfd0] !font-[Plus_Jakarta_Sans] !text-sm !text-[#1b2744] !shadow-[0_10px_30px_rgba(27,39,68,0.08)]"
    />
  </StrictMode>,
)
