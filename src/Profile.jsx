import React, { useRef, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  ProgressBar,
  ListGroup,
} from "react-bootstrap";
import { FaUser } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";

const ProfilePage = () => {
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [avatar, setAvatar] = useState(null);
  const [cover, setCover] = useState("images/profile.jpg");

  const handleAvatarClick = () => avatarInputRef.current.click();
  const handleCoverClick = () => coverInputRef.current.click();

  const handleAvatarChange = (e) => {
    if (e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleCoverChange = (e) => {
    if (e.target.files[0]) {
      setCover(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <>
      {/* Section 1 */}
      <section>
        <Container>
          {/* Top Header */}
          <Card
            className="border shadow-sm mb-3 p-4 d-flex flex-row justify-content-between align-items-center mt-5"
          >
            <h6 className="mb-0 fw-bold">Manage your profile</h6>
            <Button
              variant="light"
              className="d-flex align-items-center px-3 py-1 fw-bold"
              style={{ color: "white", background:"#3D3E82"}}
            >
              Share
            </Button>
          </Card>

          {/* Profile Card */}
          <Card className="shadow-sm border rounded-3 mb-4">
            <Card.Body className="d-flex flex-column align-items-center">
              <Row className="w-100">
                {/* Left Side - User Avatar */}
                <Col md={4} className="text-center position-relative">
                  <div className="position-relative d-inline-block">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center bg-light"
                      style={{ width: "120px", height: "120px" }}
                    >
                      {avatar ? (
                        <img
                          src={avatar}
                          alt="Avatar"
                          className="rounded-circle"
                          style={{ width: "120px", height: "120px" }}
                        />
                      ) : (
                        <FaUser size={60} className="text-secondary" />
                      )}
                    </div>

                    {/* Hidden File Input */}
                    <input
                      type="file"
                      accept="image/*"
                      ref={avatarInputRef}
                      style={{ display: "none" }}
                      onChange={handleAvatarChange}
                    />

                    {/* Camera Icon */}
                    <Button
                      variant="dark"
                      size="sm"
                      className="position-absolute bottom-0 end-0 rounded-circle p-2"
                      style={{ transform: "translate(25%, -25%)" }}
                      onClick={handleAvatarClick}
                    >
                      <FontAwesomeIcon icon={faCamera} size="sm" />
                    </Button>
                  </div>
                  <h6 className="mt-3 fw-bold">Unknown User</h6>
                  <p className="mb-0 text-muted">Company: No Name</p>
                  <small className="text-muted">No reviews yet</small>
                </Col>

                {/* Right Side - Cover Image */}
                <Col md={8} className="text-center">
                  <div className="position-relative d-inline-block w-75">
                    <img
                      src={cover}
                      alt="Cover"
                      className="img-fluid w-100 rounded"
                    />

                    <input
                      type="file"
                      accept="image/*"
                      ref={coverInputRef}
                      style={{ display: "none" }}
                      onChange={handleCoverChange}
                    />

                    <Button
                      variant="dark"
                      size="sm"
                      className="position-absolute top-0 end-0 rounded-circle p-2 m-2"
                      onClick={handleCoverClick}
                    >
                      <FontAwesomeIcon icon={faCamera} size="sm" />
                    </Button>
                  </div>
                </Col>
              </Row>

              {/* Save Button */}
              <div className="w-100 text-end mt-3">
                <Button
                  variant="success"
                  className="px-4 fw-bold"
                  style={{ backgroundColor: "#3D3E82", border: "none" }}
                >
                  Save Profile
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Container>
      </section>

      {/* Main Content Layout */}
      <section className="mb-5">
        <Container>
          <Row className="g-4">
            {/* Left Section */}
            <Col md={8}>
              <Card className="mb-4 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>
                    Get to know Uflye Explorer
                  </Card.Title>
                  <div className="d-flex gap-2 mt-3">
                    <Badge style={{ backgroundColor: "#3D3E82" }}>
                      Flight Deals
                    </Badge>
                    <Badge style={{ backgroundColor: "#3D3E82" }}>
                      Travel Packages
                    </Badge>
                  </div>
                </Card.Body>
              </Card>

              <Card className="mb-4 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>
                    Available Trips
                  </Card.Title>
                  <Card.Text className="text-muted mt-2">
                    Your travel deals will appear here within 24 hours once your
                    agency ID is linked to your Uflye profile.
                  </Card.Text>
                </Card.Body>
              </Card>

              <Card className="mb-4 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>Past Trips</Card.Title>
                  <Card.Text className="text-muted mt-2">
                    Past travel history is currently unavailable.
                  </Card.Text>
                </Card.Body>
              </Card>

              <Card className="mb-4 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>
                    Traveler Reviews
                  </Card.Title>
                  <Card.Text className="text-muted mt-2">
                    No reviews yet.
                  </Card.Text>
                </Card.Body>
              </Card>

              <Card className="mb-4 shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>
                    Service Destinations (0)
                  </Card.Title>
                </Card.Body>
              </Card>
            </Col>

            {/* Right Section */}
            <Col md={4}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title style={{ color: "#3D3E82" }}>
                    Promote yourself on Uflye
                  </Card.Title>

                  <ProgressBar
                    now={0}
                    className="mt-3"
                    label="0%"
                    style={{ backgroundColor: "#e9ecef" }}
                    variant="success"
                  />

                  <p className="text-muted small mt-2">
                    Your profile is 0% complete
                  </p>

                  <ListGroup variant="flush" className="mt-3 small">
                    <ListGroup.Item>1. Personal Info</ListGroup.Item>
                    <ListGroup.Item>2. Agency Info</ListGroup.Item>
                    <ListGroup.Item>3. Add a Profile Photo</ListGroup.Item>
                    <ListGroup.Item>4. Add a Cover Photo</ListGroup.Item>
                    <ListGroup.Item>5. Add "About Us"</ListGroup.Item>
                    <ListGroup.Item>6. Add Destinations</ListGroup.Item>
                    <ListGroup.Item>7. Travel Packages</ListGroup.Item>
                    <ListGroup.Item>8. Website</ListGroup.Item>
                    <ListGroup.Item>9. Social Media</ListGroup.Item>
                    <ListGroup.Item>10. Get 5 traveler reviews</ListGroup.Item>
                  </ListGroup>

                  <Button
                    className="w-100 mt-4 fw-bold"
                    style={{ backgroundColor: "#3D3E82", border: "none" }}
                  >
                    Save Profile
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default ProfilePage;
