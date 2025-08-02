import { BrowserRouter, Routes,Route} from 'react-router-dom';
import React, { useState } from 'react';

import './App.css';
import Navbar from './Navbar/Navbar';
import Home from './Home/Home';
import SignIn from './SignIn/SignIn';
import SignUp from './SignUp/SignUp';
import About from './About/About';
import Crud from './Crud/Crud';
import Footer from './Footer/Footer';
import Nutrition from './Home/Nutrition/Nutrition';
import Meditation from './Meditation/Meditation';
import Exercise from './Exercise/Exercise';
import Table from './Table/Table';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import Experiment from './Experiment/Experiment';
import PrivacyPolicy from './PrivacyPolicy/PrivacyPolicy';

function App() {

  const [userListUpdated, setUserListUpdated] = useState(false); // To trigger table refresh

  const handleRegister = () => {
    setUserListUpdated(prevState => !prevState); // Toggle to trigger refresh
  };

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
    <Route path="/Home" element={<Home/>}></Route>
      <Route path="/About" element={<About/>}></Route>
      <Route path='/Crud' element={<Crud/>}></Route>
      {/* <Route path="/Signin" element={<Signin/>}></Route> */}
      <Route path='/SignUp' element={      <SignUp onRegister={handleRegister} />
}></Route>
      <Route path='/SignIn' element={<SignIn/>}></Route>
      <Route path='/Footer' element={<Footer/>}></Route>
      <Route path='/Nutrition' element={<Nutrition/>}></Route>
      <Route path='/Meditation' element={<Meditation/>}></Route>
      <Route path='/Exercise' element={<Exercise/>}></Route>
      <Route path='/Table' element={<Table refresh={userListUpdated} />}></Route>
      {/* <Route path='/Experiment' element={<Experiment/>}></Route> */}
      <Route path='/PrivacyPolicy' element={<PrivacyPolicy/>}></Route>



      


     
      
    </Routes>
    <Footer/>
    
    </BrowserRouter>
    
    </>
  );
}

export default App;
