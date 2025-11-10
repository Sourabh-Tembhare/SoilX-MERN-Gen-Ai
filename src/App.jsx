import React, { useEffect, useState } from "react";
import Splash from "./components/common/Splash";
import { useSelector } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignUp from "./pages/auth/SignUp";
import { Toaster } from "react-hot-toast";
import Otp from "./pages/auth/Otp";
import Login from "./pages/auth/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import ContactUs from "./pages/ContactUs";
import Chat from "./pages/Chat";



const App = () => {
  const {token} = useSelector((state)=> state.auth);
  const [loading, setLoading] = useState(true);

 const timer =  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },2000);

    return  ()=>{
      clearTimeout(timer)
    }
  });

  const router = createBrowserRouter([
  {
    path:"/",element:<>{token ? <Home/> : <SignUp/>}</>
  },
  {path:"/otp",element:<><Otp/></>},
  {path:"/login",element:<><Login/></>},
  {path:"/about",element:<><About/></>},
  {path:"/features",element:<><Features/></>},
  {path:"/contact",element:<><ContactUs/></>},
  {path:"chat",element:<><Chat/></>}
  ])

  if(loading){
    return (
      <Splash/>
    )
  }
  else{
    return (
 <div>
 <RouterProvider  router={router}>
 </RouterProvider>
 <Toaster/>
 </div>

    )
  }

};

export default App;
