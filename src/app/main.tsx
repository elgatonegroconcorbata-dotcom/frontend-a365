import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import React from 'react'
import { ChakraProvider, defaultSystem } from "@chakra-ui/react"

createRoot(document.getElementById('root')!).render(
 <React.StrictMode>
    <ChakraProvider value={defaultSystem}>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)





