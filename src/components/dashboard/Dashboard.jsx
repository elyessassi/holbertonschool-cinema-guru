import './dashboard.css'

import Header from '../navigation/Header'
import SideBar from '../navigation/SideBar'
import HomePage from './HomePage'
import Favorites from './Favorites'
import WatchLater from './WatchLater'
import { BrowserRouter , Route, Routes, Navigate} from 'react-router-dom'

function Dashboard({userUsername, setIsLoggedIn}){
    
    return(
        <>
        
        <BrowserRouter>
            <Header userUsername={userUsername} setIsLoggedIn={setIsLoggedIn}></Header>
                    <SideBar></SideBar>
            
                
            <Routes>
                <Route path='/home' element={<HomePage></HomePage>}/>
                <Route path='/favorites' element={<Favorites></Favorites>}/>
                <Route path='/watchlist' element={<WatchLater></WatchLater>}/>
            </Routes>
        </BrowserRouter>
            
        </>
    )

    
 //     <Route path='/' element={<App></App>}></Route>
//      <Route path='/home' element={<App></App>}/>
//      <Route path='/favorites' element={<App></App>}/>
//      <Route path='/watchlist' element={<App></App>}/>
//    </Routes>
//  </BrowserRouter>
}

export default Dashboard