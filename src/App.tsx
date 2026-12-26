
import { Navigate, Route, Routes } from 'react-router-dom'

import { CoinDetail } from './pages/CoinDetail'
import { Dashboard } from './pages/Dashboard'
import { Layout } from './components/layout/Layout'

const App = () => {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/coin/:id' element={<CoinDetail/>}/>
        <Route path='*' element={<Navigate to="/" replace/>}/>
      </Route>
      
    </Routes>
  )
}
export default App
