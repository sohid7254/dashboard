import React from 'react';
import { createBrowserRouter } from 'react-router';
import Rootlayout from '../Layout/Rootlayout';
import Home from '../Pages/Home';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Rootlayout/>,
        children: [
            {
                index: true,
                element: <Home/>
            }
        ]
    }
])