import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import NotFound from "./pages/NotFound";

import { fetchCourses, fetchCourseById } from "./data";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {index: true,element: <Home />},
      {path: "about", element: <About />},

      {
        path: "courses",
        element: <Courses />,
        loader: async () => {
          const courses = await fetchCourses();
          return { courses };
        },
      },
    {
      path: "courses/:id",
      element: <CourseDetail/>,
      errorElement: <NotFound/>,
      loader: async ({ params }) => {
        const id= Number(params.id);
        const course = await fetchCourseById(id);

        if (!course) {
          throw new Response("Not Found",{status: 404});
        }
        return {course};
      },
    },
    {path: "*",element: <NotFound />},
  ],
},
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
  <RouterProvider router={router} />
  </React.StrictMode>
);