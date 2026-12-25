import { createBrowserRouter, RouterProvider } from 'react-router';




// Main Pages
import Home from '../pages/Home';
import UploadBRD from '../pages/UploadBRD';
import TestCase from '../pages/TestCase';
import History from '../pages/History';

// Auth Pages
import Login from '../auth/Login';
import Register from '../auth/Register';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../Layouts/AuthLayout';
import Requirements from '../pages/Requirements';
const router = createBrowserRouter([

    // Main Layout Routes
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'upload',
                element: <UploadBRD />
            },
            {
                path: 'test-cases',
                element: <TestCase />
            },
            {
                path: 'history',
                element: <History />
            },
            {
                path :"requirements",
                element : <Requirements />
            }
        ]
    },

    // Auth Layout Routes
    {
        path: '/',
        element:  <AuthLayout />,
        children: [
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            }
        ]
    }

]);

function AppRoutes() {
    return <RouterProvider router={router} />;
}

export default AppRoutes;