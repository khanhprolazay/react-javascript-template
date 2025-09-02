import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootRoute } from './routes';

const router = createBrowserRouter([RootRoute]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;