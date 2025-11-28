import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createGlobalStyle } from 'styled-components'
import { BrowserRouter } from 'react-router-dom'
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Poppins', sans-serif;
    background-color: #f4f4f4;
    color: #222;
    padding: 10px 60px;
  }`

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StrictMode>
    <GlobalStyle/>
    <App />
  </StrictMode>,
  </BrowserRouter>
)
