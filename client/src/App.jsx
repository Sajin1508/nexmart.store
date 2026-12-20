import {createBrowserRouter , RouterProvider} from 'react-router-dom'
import MainPage from './users/mainPage'
import LoginPage from './loginPage'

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
}


])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
