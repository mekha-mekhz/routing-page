import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Aboutpage from './pages/Aboutpage'
import User from './pages/User'
import Notfound from './pages/Notfound'
import Userdetails, { userLoader } from './pages/Userdetails'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navbar />,
      children: [
        { path: 'home', element: <Homepage /> },

        { path: 'about', element: <Aboutpage /> },

        { path: 'user', element: <Userdetails />, loader: userLoader },
        { path: 'user/:id', element: <User /> },
        { path: '/', element: <Notfound /> }
      ]

    }
  ])



  return <RouterProvider router={router} />
}
export default App
