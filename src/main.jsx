import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './styles/global.css'

// Ponto de entrada da aplicação.
// Cria a raiz React no elemento #root e renderiza o componente principal.
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode ajuda a identificar práticas inseguras durante desenvolvimento.
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)