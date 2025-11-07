// import './App.css'
// import Home from './pages/Home'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Login from './pages/Login'
// import { Provider } from 'react-redux'
// import store from './store/Store'
// import ScrollToTopButton from './Components/Scrolltotop'
// import StudentDashboard from './Dashboard/StudentDashboard'
// import Facultydashboard from './Dashboard/Facultydashboard'
// import Signup from './pages/Signup'

// function App() {
  
//   return (
//     <>
    
//     <Provider store={store}>
      
//     <BrowserRouter>
//     <Routes>
//       <Route path='/' element={<Home/>}></Route>
//       <Route path='/login' element={<Login/>}></Route>
//       <Route path='/signup' element={<Signup/>}></Route>
//       <Route path='/studentdashboard' element={<StudentDashboard/>} ></Route>
//       <Route path='/facultydashboard' element={<Facultydashboard/>}></Route>
//       </Routes>
//     </BrowserRouter>
//     </Provider>
//       <ScrollToTopButton/>
//     </>
//   )
// }

// export default App



import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

export default function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}
