import { Link, Outlet } from 'react-router';
const Navigation = () => {
    return ( 
        <section>
  <nav>
    <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/NoPage">No Page</Link></li>
    </ul>
  </nav>
   <Outlet />
   </section>
    );
}
 
export default Navigation;