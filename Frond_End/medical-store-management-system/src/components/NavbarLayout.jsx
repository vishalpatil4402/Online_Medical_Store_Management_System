import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

function MainLayout() {
  const location = useLocation();
  const noNavbar = ['/login1', '/signup'].includes(location.pathname);

  return (
    <>
      {!noNavbar && <Navbar />}
      <Outlet />
    </>
  );
}
export default MainLayout;
