import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import Nav from './components/Nav/Nav';
import Card from './components/Card/Card';
import Main from './components/Main/Main';
import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';

function App() {

  const navItems = [
     { label: "Домой", href: "#" },
     { label: "Компоненты", href: "#components" },
     { label: "Контакты", href: "#contacts" }
   ];

   const sidebarLinks = [
     { label: "Документация", href: "#docs" },
     { label: "Быстрый старт", href: "#start" },
     { label: "О проекте", href: "#about" }
   ];

   return (
     <>
       <Header version="v1.0" subtitle="Макет страницы на React (JSX)" />
       <Nav items={navItems} />
       <div className="layout">
         <Main />
         <Sidebar sections={sidebarLinks} />
       </div>
       <Footer />
     </>
   );
}

export default App;
