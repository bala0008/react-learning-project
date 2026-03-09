import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
function NavbarMenu() {
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>

                <Navbar.Brand as={Link} to="/">
                    MyApp
                </Navbar.Brand>

                <Navbar.Toggle />

                <Navbar.Collapse>
                    <Nav className="ms-auto">

                        <Nav.Link as={Link} to="/login">
                            Login
                        </Nav.Link>

                        <Nav.Link as={Link} to="/register">
                            Register
                        </Nav.Link>

                        <Button variant="outline-light" className="ms-3">
                            Logout
                        </Button>

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
    );
}

export default NavbarMenu;