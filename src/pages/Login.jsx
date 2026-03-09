import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function Login() {
    return (
        <Container className="mt-5">
            <Row className="justify-content-center">

                <Col md={5}>
                    <Card className="shadow">

                        <Card.Body>

                            <h3 className="text-center mb-4">Login</h3>

                            <Form>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter email" />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" />
                                </Form.Group>

                                <Button variant="primary" className="w-100">
                                    Login
                                </Button>

                            </Form>

                        </Card.Body>

                    </Card>
                </Col>

            </Row>
        </Container>
    );
}

export default Login;