import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function Register() {
    return (
        <Container className="mt-5">
            <Row className="justify-content-center">

                <Col md={6}>
                    <Card className="shadow">

                        <Card.Body>

                            <h3 className="text-center mb-4">Register</h3>

                            <Form>

                                <Form.Group className="mb-3">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control type="text" placeholder="Full Name" />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter email" />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control type="password" placeholder="Confirm Password" />
                                </Form.Group>

                                <Button variant="success" className="w-100">
                                    Register
                                </Button>

                            </Form>

                        </Card.Body>

                    </Card>
                </Col>

            </Row>
        </Container>
    );
}

export default Register;