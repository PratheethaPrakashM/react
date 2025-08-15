import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Test3 from './components/Test3';
// import Register from './components/Register.jsx';
// import View from './components/View.jsx';
// import Error from './components/Error.jsx';

function App() {
 return( <>
 {/* <BrowserRouter>
 <Routes>
  <Route path="/" element={<Register/>}/>
  <Route path="/V" element={<View/>}/>
  <Route path="/*" element={<Error/>}/>
  </Routes>
</BrowserRouter> */}
<Test3/>
    </>);
}

export default App
