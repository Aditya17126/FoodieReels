import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ChooseRegister                   from '../Pages/Auth/ChooseRegister'
import UserRegister                     from '../Pages/Auth/UserRegister'
import FoodPartnerRegister              from '../Pages/Auth/FoodPartnerRegsiter'
import FoodPartnerLogin                 from '../Pages/Auth/FoodPartnerLogin'
import UserLogin                        from '../Pages/Auth/UserLogin'
import Home                             from '../Pages/General/Home'
import CreateFood                       from '../Pages/Food-Partner/CreateFood'
import Profile                          from '../Pages/Food-Partner/Profile'
import Saved from '../Pages/General/Saved'
import BottomNav from '../Components/BottomNav'
 
const AppRoutes = () => {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/register"              element={<ChooseRegister />} />
        <Route path="/user/register"         element={<UserRegister/>} />
        <Route path="/user/login"            element={<UserLogin />} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
        <Route path="/food-partner/login"    element={<FoodPartnerLogin/>} />
        <Route path="/"                      element={<><Home/> <BottomNav /> </>} />
        <Route path="/create-food"           element={<CreateFood />} />
        <Route path="/food-partner/:id"      element={<Profile />} />
        <Route path="/saved"                 element={<><Saved /><BottomNav /></>} />
      </Routes>
   </BrowserRouter>
  )
}

export default AppRoutes