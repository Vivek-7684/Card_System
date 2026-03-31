import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminRoutes from './admin/routes/AdminRoutes';
import { Toaster } from 'sonner';

const router = createBrowserRouter([
  { path: "/admin/*", element: <AdminRoutes /> },
]);

function App() {
  return (
    <div className='overflow-hidden'>
      <Toaster richColors position="top-right" closeButton theme='system' />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;