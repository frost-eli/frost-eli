
import './App.css';
import'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Addcakes from './components/Addcakes';
import Mpesapayment from './components/Mpesapayment';
import Signup from './components/Signup';
import Signin from './components/Signin';
import ContactUs from './components/ContactUs';
import Home from './components/Home';



function App() {
  return (
    <Router>
      <div className="App">
      <div className='App-header'>
    <h1 className='text-warning'>Welcome to Frost bakers</h1>
    </div>
     {/* links to connect the routes */}
    <nav>
      <Link to ='/Signup'className='btn btn-outline-success ms-2'>Signup</Link>
      <Link to ='/Signin'className='btn btn-outline-success ms-2'>Signin</Link>
      <Link to ='/Addcakes'className='btn btn-outline-success ms-2'>Addcakes</Link>
      
      <Link to ='/ContactUs'className='btn btn-outline-success ms-2'>ContactUs</Link>
      <Link to ='/Home' className='btn btn-outline-success ms-2'>Home</Link>
    </nav>
     {/* Routing the components */}
    <Routes>
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/Signin' element={<Signin/>}/>
      <Route path='/Addcakes' element={<Addcakes/>}/>
      
      <Route path='/Mpesapayment' element={<Mpesapayment/>}/>
      <Route path='/ContactUs' element={<ContactUs/>}/>
      <Route path='/Home' element ={<Home/>}/>
    </Routes>
     
    </div>
    </Router>
  );
}

export default App;
