import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Layout from "./Layout";
import Store from "./pages/Store";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Category from "./components/Store/Category";
import AllProducts from "./components/Store/AllProducts";
const queryClient = new QueryClient();
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "store",
          element: <Store />,
          children: [
            {
              index: true,
              element: <AllProducts />,
            },
            {
              path: ":category",
              element: <Category />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
