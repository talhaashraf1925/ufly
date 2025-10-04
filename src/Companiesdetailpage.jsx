import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

const Companiesdetailpage = () => {
  return (
    <Container className="my-4">
      {/* Header Section */}
      <Row className="mb-4">
        <Col md={6}>
          <Card className="p-3 text-center mt-3">
            <div className="justify-content-center mb-3 p-3">
              <FontAwesomeIcon icon={faUser} size="3x" style={{ color: "#3D3E82" }} />
            </div>
            <h5>GlobeTrekker</h5>
            <p className="mb-0 text-muted">
              No reviews yet – <a href="#">Write a review</a>
            </p>
            <p className="text-muted">No trips booked yet</p>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 text-center border-0">
            <img
              src="/images/cdp.jpg"
              alt="banner"
              className="img-fluid rounded"
            />
          </Card>
        </Col>
      </Row>

      {/* About + Contact Section */}
      <Row className="mb-4">
        <Col md={8}>
          <Card className="p-3">
            <h5>Get to know GlobeTrekker</h5>
            <p>
              <strong>City:</strong> ["Karachi"]
            </p>
            <p>
              <strong>Location:</strong> Clifton, Karachi, Pakistan
            </p>
            <p>
              <strong>Company:</strong> GlobeTrekker Travel & Tours
            </p>
            <p className="text-muted">Posted 3 weeks ago</p>
            <hr />
            <h6>
              <strong>Description:</strong>
            </h6>
            <p>
              Our mission is to make travel simple, exciting, and memorable. We
              specialize in personalized holiday packages, international tours,
              and seamless travel experiences that fit your needs. With a team
              of passionate travel experts and global partners, we provide
              affordable flights, luxury accommodations, and unforgettable
              adventures. Whether it's a relaxing beach vacation, a cultural
              getaway, or a thrilling mountain trek, GlobeTrekker makes your
              travel dreams come true.
            </p>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-3">
            <h5>Contact Seller</h5>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Your Name *</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  defaultValue="Arooj"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your Email *</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  defaultValue="arooj@gmail.com"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number *</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your number"
                  defaultValue="122-323-44221"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message *</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="I am interested in your travel packages. Please contact me."
                />
              </Form.Group>

              <Button variant="" type="submit" className="w-100" style={{ background: "#3D3E82", color: "white" }}>
                Send Message
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>

      {/* Listings & Deals Section */}
      <Row className="mb-4">
        <Col>
          <Card className="p-3">
            <h5>Travel Packages & Deals</h5>
            <h6>Available Packages</h6>
            <p className="text-muted">
              Currently, no active packages are listed. Please check back soon!
            </p>
            <hr />
            <h6>Booked Trips</h6>
            <p className="text-muted">
              No past booking data available at the moment.
            </p>
          </Card>
        </Col>
      </Row>

      {/* Reviews Section */}
      <Row>
        <Col>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5>GlobeTrekker's Reviews</h5>
              <Button variant="" size="sm" style={{background:"#3D3E82", color:"white"}}>
                Write a review
              </Button>
            </div>
            <Card className="p-3">
              <h6>Reviews</h6>
              <p className="text-muted mb-0">No reviews yet.</p>
            </Card>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Companiesdetailpage;
