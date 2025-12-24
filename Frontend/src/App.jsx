
import './css/App.css'
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import Profile from './pages/Profile';
import { Routes,Route } from 'react-router-dom';
import { MovieProvider }from './contexts/MovieContext.jsx'; 
import NavBar from './component/navbar.jsx';


function App() {
 
  return ( 
    <MovieProvider>
      <NavBar/>
    <main className="main-content">
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/favorites' element={<Favorites/>}/>
      <Route path='/profile' element={<Profile/>}/>
     
    </Routes>


    </main>
    
   </MovieProvider>

  );
}


export default App
