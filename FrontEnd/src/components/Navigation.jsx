import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavLink from 'react-bootstrap/esm/NavLink';
import "../styles/Navigation.css";
import logo from '../assets/logo.jpg';


function Navigation() {
  const user = JSON.parse(localStorage.getItem('currentUser'));

  function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '/login';
  }

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
      <Container>
        {/* Logo & Brand Name */}
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img 
            src={logo} 
            alt="Hotel Logo" 
            style={{ height: '50px', width: '50px', marginRight: '10px' }} 
          />
          <span>Hotel Lotus</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/About">About</Nav.Link>

            {user ? (
              <>
                <NavLink href="/Bookings">Bookings</NavLink>
                <div className="dropdown">
                  <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                    <i className="fa fa-user m-2"></i> {user.name}
                  </button>
                  <div className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                    <a className="dropdown-item" href="/Bookings">Bookings</a>
                    <a className="dropdown-item" href="/DashBoard">DashBoard</a>
                    <a className="dropdown-item" href="#" onClick={logout}>Logout</a>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Nav.Link href="/login">Login</Nav.Link>
                <Nav.Link href="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
