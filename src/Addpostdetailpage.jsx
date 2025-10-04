import React from "react";
import { Container, Row, Col, Card, Button, Nav, Form } from "react-bootstrap";
import {
  FaPlaneDeparture,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaPhoneAlt,
  FaComments,
} from "react-icons/fa";

const Addpostdetailpage = () => {
  return (
    <Container fluid className="py-4" style={{ backgroundColor: "#f8f9fa" }}>
      <Row>
        {/* Sidebar */}
        <Col md={3}>
          <div
            style={{
              maxHeight: "80vh", // Sidebar scroll height
              overflowY: "auto",
              paddingRight: "5px",
            }}
          >
            {/* Categories */}
            <Card className="mb-3 shadow-sm border-0">
              <Card.Body className="p-3">
                <h5 className="fw-bold" style={{ color: "#3D3E82" }}>
                  Categories
                </h5>
                <Nav className="flex-column mt-2">
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Flights
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Hotels
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Holiday Packages
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Umrah Packages
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Visa Services
                  </Nav.Link>
                </Nav>
              </Card.Body>
            </Card>

            {/* Locations */}
            <Card className="shadow-sm border-0">
              <Card.Body className="p-3">
                <h5 className="fw-bold" style={{ color: "#3D3E82" }}>
                  Locations
                </h5>
                <Form.Control
                  type="text"
                  placeholder="Search Location"
                  className="mb-3 shadow-none"
                />
                <Nav className="flex-column">
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Islamabad
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Lahore
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Karachi
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Dubai
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Istanbul
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Makkah
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    London
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Paris
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    New York
                  </Nav.Link>
                  <Nav.Link href="#" style={{ color: "#3D3E82" }}>
                    Bangkok
                  </Nav.Link>
                </Nav>
              </Card.Body>
            </Card>
          </div>
        </Col>

        {/* Main Content */}
        <Col md={9}>
          <h4 className="mb-4 fw-bold" style={{ color: "#3D3E82" }}>
            Travel Packages in Pakistan
          </h4>

          {/* Travel Package Card */}
          <Card className="mb-3 shadow-sm border-0">
            <Row className="g-0">
              <Col md={4}>
                <Card.Img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                  alt="Travel package"
                  className="h-100"
                  style={{ objectFit: "cover" }}
                />
              </Col>
              <Col md={8}>
                <Card.Body>
                  <Card.Title className="fw-bold" style={{ color: "#3D3E82" }}>
                    Rs 95,000
                  </Card.Title>
                  <Card.Text className="fw-semibold">
                    7 Days Dubai Tour Package with Flights & Hotel
                  </Card.Text>

                  <Row className="text-muted small mb-2">
                    <Col xs={4}>
                      <FaPlaneDeparture className="me-1" /> Karachi
                    </Col>
                    <Col xs={4}>
                      <FaMapMarkerAlt className="me-1" /> Dubai
                    </Col>
                    <Col xs={4}>
                      <FaCalendarAlt className="me-1" /> 7 Days
                    </Col>
                  </Row>

                  <p className="small mb-1">All Inclusive • 4 Star Hotel</p>
                  <p className="text-muted small">Last updated: 2 days ago</p>

                  <div className="d-flex gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      style={{ borderColor: "#3D3E82", color: "#3D3E82" }}
                    >
                      <FaPhoneAlt className="me-1" /> Call
                    </Button>
                    <Button
                      size="sm"
                      style={{ backgroundColor: "#3D3E82", border: "none" }}
                    >
                      <FaComments className="me-1" /> Chat
                    </Button>
                  </div>
                </Card.Body>
              </Col>
            </Row>
          </Card>

          {/* Another Travel Package */}
          <Card className="mb-3 shadow-sm border-0">
            <Row className="g-0">
              <Col md={4}>
                <Card.Img
                  src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
                  alt="Travel package"
                  className="h-100"
                  style={{ objectFit: "cover" }}
                />
              </Col>
              <Col md={8}>
                <Card.Body>
                  <Card.Title className="fw-bold" style={{ color: "#3D3E82" }}>
                    Rs 150,000
                  </Card.Title>
                  <Card.Text className="fw-semibold">
                    10 Days Turkey Tour with Hotels & City Tours
                  </Card.Text>

                  <Row className="text-muted small mb-2">
                    <Col xs={4}>
                      <FaPlaneDeparture className="me-1" /> Lahore
                    </Col>
                    <Col xs={4}>
                      <FaMapMarkerAlt className="me-1" /> Istanbul
                    </Col>
                    <Col xs={4}>
                      <FaCalendarAlt className="me-1" /> 10 Days
                    </Col>
                  </Row>

                  <p className="small mb-1">Luxury Hotels • Guided Tours</p>
                  <p className="text-muted small">Last updated: 5 days ago</p>

                  <div className="d-flex gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      style={{ borderColor: "#3D3E82", color: "#3D3E82" }}
                    >
                      <FaPhoneAlt className="me-1" /> Call
                    </Button>
                    <Button
                      size="sm"
                      style={{ backgroundColor: "#3D3E82", border: "none" }}
                    >
                      <FaComments className="me-1" /> Chat
                    </Button>
                  </div>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Addpostdetailpage;
