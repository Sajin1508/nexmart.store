import {createBrowserRouter , RouterProvider} from 'react-router-dom'
import MainPage from './users/mainPage'
import LoginPage from './loginPage'
import RegisterPage from './registerPage'

function App() {

const router = createBrowserRouter([{
  path:'/home',
  element:<MainPage/>,
},
{
  path:'/',
  element:<MainPage/>,
},
{
  path:'/login',
  element:<LoginPage/>
},
{
  path:'/register',
  element:<RegisterPage/>
}


])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
