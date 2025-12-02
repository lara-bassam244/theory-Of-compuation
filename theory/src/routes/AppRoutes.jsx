import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './MainLayout'
import NfaToDfa from '../pages/nfaToDfa/NfaToDfa'
import Dafsa from '../pages/Dafsa/Dafsa'

const AppRoutes = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route element={<MainLayout />}>
              <Route path='/' element={<NfaToDfa />} />
              <Route path='/Dafsa' element={<Dafsa />} />
            </Route>
        </Routes>
        
    </BrowserRouter>
  )
}

export default AppRoutes