import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./tests/dayOne.ts"
import './index.css'
import App from './App.tsx'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter } from 'react-router-dom'
import { shouldRetry } from './utils/errors.ts'

const queryClient=new QueryClient({
  defaultOptions:{
    queries:{
      staleTime:60*1000,
      retry:shouldRetry,
      refetchOnWindowFocus:false,
    },
  },
});

createRoot(document.getElementById('root')!).render(

  <StrictMode>
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
    <App />
    <ReactQueryDevtools initialIsOpen={false}/>
    </BrowserRouter>
  </QueryClientProvider>
  </StrictMode>,
)
