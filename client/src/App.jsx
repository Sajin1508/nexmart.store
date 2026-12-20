import {createBrowserRouter , RouterProvider} from 'react-router-dom'
import MainPage from './users/mainPage'

function App() {

const router = createBrowserRouter([{
  path:'/home',
  element:<MainPage/>,
},
{
  path:'/',
  element:<MainPage/>,
}])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
