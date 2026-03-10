import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Login";
import Browse from "./Browse";

// TMDB Sample Request
// https://api.themoviedb.org/3/discover/movie?api_key=5860927387f0cb1c5c37bea7553ba2d1

const Body = () => {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/browse",
      element: <Browse />,
    },
  ]);

  return (
    <div className="bg-black">
      <RouterProvider router={appRouter} />
    </div>
  );
};

export default Body;
