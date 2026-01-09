import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Header from './componants/Header/Header';  
import Main1 from './componants/Main/main1';
import Main2 from './componants/Main2/main2';
import AuthForm from './componants/Login_Register/loginReg';
import PageUser from './componants/PageUser/pageUser';
import TableC from './componants/TableCahier/table';
import Contact from './componants/contact/contact';
import LogAdmis from '../src/Admis/loginRegAdmis/loginRegAdmis';
import Admis from '../src/Admis/AdmsiDash/AdmsiDash';
import Footer from './componants/Footer/footer';
import 'fontsource-amiri';

function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Header />
          <Main1 /> {/* Afficher Main1 sur la route principale */}
          <Main2 />
          <TableC/>
          <Contact />
          <Footer />
        </>
      ),
    },
    {
      path: "/loginReg",
      element: <AuthForm />, // Ajoutez la route pour AuthForm
    },
    {
      path: "/pageUser",
      element: <PageUser />, // Ajoutez la nouvelle route pour pageUser
    },
    {
      path: "/LoginRegAdmis",
      element: <LogAdmis />, // Ajoutez la nouvelle route pour pageUser
    },
    {
      path: "/AdmisPann",
      element: <Admis />, // Ajoutez la nouvelle route pour pageUser
    },
    
  ]);

  return (
    <div className="App">
      <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;