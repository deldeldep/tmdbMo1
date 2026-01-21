
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickBtn from './components/QuickBtn';
import Home from './pages/Home';
import Drama from './pages/Drama';
import Comedy from './pages/Comedy';
import ComedyDetail from './pages/ComedyDetail';
import Upcomming from './pages/Upcomming';
import RecommendDetail from './pages/RecommendDetail';
import DramaDetail from './pages/dramaDetail';
import Action from './pages/Action';
import ActionDetail from './pages/ActionDetail';
import Romance from './pages/Romance';
import RomanceDetail from './pages/RomanceDetail';

import './App.scss'


function App() {
  
  return (
    <>
     <Header />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/drama' element={<Drama />} />
          <Route path='/drama/:id' element={<DramaDetail />} />
          <Route path='/comedy' element={<Comedy />} />
          <Route path='/comedy/:id' element={<ComedyDetail />} />
          <Route path='/romance' element={<Romance />} />
          <Route path='/romance/:id' element={<RomanceDetail />} />
          <Route path='/action' element={<Action />} />
          <Route path='/action/:id' element={<ActionDetail />} />
          <Route path='/upcomming/:id' element={<Upcomming />} />
          <Route path='/recommendDetail/:id' element={<RecommendDetail />} />
        </Routes>

     <Footer />
     <QuickBtn />
    </>
  )
}

export default App
