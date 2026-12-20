import './App.css';
import 'primereact/resources/themes/lara-light-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Routing } from './Component/Routing';
import { Nav } from './Component/Nav';
import { Provider } from 'react-redux';
import store from './Redux/Store';

function AppContent() {
  const location = useLocation();
  
  // אם המשתמש נמצא בעמוד הבית, נגדיר מחלקת רקע אחרת
  const appClass = location.pathname === "/home" ? "home-background" : "default-background";

  return (
    <div className={`App ${appClass}`}>
      <Nav />
      <Routing />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent /> 
      </BrowserRouter>
    </Provider>
  );
}

export default App;
