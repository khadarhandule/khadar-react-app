import './App.css'
import Counter from './components/Counter';
import Greetings from './components/Greetings';
import Notification from './components/Notification';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import ThemeToggle from './components/Theme-Switcher';
import ClickExample from './components/Click-Event';
import Inputter from './components/Inputter';
import WelcomeMsg from './components/Welcome-Msg';
import UserList from './components/UserList';
import NameForm from './components/NameForm';
import UncontrolledInput from './components/UncontrolledInput';
function App(){
  return (
    <>
    {/* <ThemeToggle/> */}
    {/* <NameForm/> */}
    {/* <WelcomeMsg isLoggedIn={false}/> */}
    {/* <UserList/> */}
    {/* <UncontrolledInput/> */}
    {/* <Dashboard  isLoggedIn ={true}/> */}
  {/* <Notification hasMessage= {true} /> */}
   <Greetings name="Khadar"surname="Abdilahi" />
     <Header />
     {/* <Inputter/> */}
     {/* <Greetings name="Khadar"surname="Abdilahi" /> */}
     {/* <ClickExample/> */}
     
      {/* <Counter/> */}
     
    </>
  )
}

export default App
