
import {  createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'

import Home from './pages/Home'
import TodoApp from './pages/TodoApp'
import Header from './layout/Header'



const LayoutWithHeader = () => (
    <>
        <Header />
        <Outlet />
    </>
)
const router = createBrowserRouter([
    {
        element: <LayoutWithHeader />,
        children: [
            { path: "/", element: <Home /> },
        ],
    },
    {
        path: "/todoapp",
        element: <TodoApp />,
    },
])


const Router = () => <RouterProvider router={router} />

export default Router
