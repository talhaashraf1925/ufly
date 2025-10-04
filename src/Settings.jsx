import React, { useState } from "react";
import {
    Container,
    Navbar,
    Nav,
    Button,
    Offcanvas,
    Row,
    Col,
    Card,
    Form,
} from "react-bootstrap";
import {
    FaHome, FaSearch, FaPlus, FaComments, FaEnvelope, FaChartLine, FaUserCircle,
} from "react-icons/fa";
import {
    FaBars,
    FaPlusCircle,
    FaBuilding,
    FaCog,
    FaClipboardList,
    FaUser, FaSlidersH, FaKey, FaMapMarkerAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Settings() {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [active, setActive] = useState("settings");

    const navigate = useNavigate();

    const handleChange = (e) => {
        const value = e.target.value;
        if (value) {
            navigate(value); // Navigate to selected page
        }
    };

    return (
        <>
            {/* Top Navbar */}
            <Navbar bg="white" className="shadow-sm px-3" expand="lg">
                <Button
                    variant="light"
                    className="border-0 me-3 d-lg-none"
                    onClick={handleShow}
                >
                    <FaBars size={20} />
                </Button>
                <Navbar.Brand href="#" className="ms-5">
                    <FaMapMarkerAlt size={25} style={{ color: "#3D3E82", marginLeft: "10px" }} />
                    Profolio
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center mt-2 mt-lg-0">
                        <a
                            href="https://uflye.com/"
                            className="text-decoration-none text-dark me-3"
                        >
                            Go to uflye.com
                        </a>
                        <Link to="/MyListing" className="text-decoration-none text-dark me-3 mt-1">
                            My Listings
                        </Link>
                        <Link to="/PostListing">
                            <Button
                                variant="success"
                                className="me-3 rounded-pill px-4 mt-2 text-light"
                                style={{ background: "#3D3E82" }}
                            >
                                Post Listing
                            </Button>
                        </Link>

                        <FaUserCircle size={28} className="mt-2" />
                    </Nav>
                </Navbar.Collapse>
            </Navbar>

            {/* Sidebar Offcanvas */}
            {/* Sidebar Offcanvas */}
            <div
                className="d-flex"
                onMouseEnter={handleShow}
                onMouseLeave={handleClose}
            >
                {/* Mini Sidebar (Icons) */}
                <div
                    className="d-none d-lg-flex flex-column align-items-center bg-white shadow-sm position-fixed top-0 start-0 h-100 p-3 gap-4"
                    style={{ width: "70px", borderRight: "1px solid #eee", zIndex: 1030 }}
                >
                    <Button variant="light" style={{ border: "none" }}>
                        <FaBars size={20} />
                    </Button>
                    <FaHome size={20} color="#999" />
                    <FaPlusCircle size={20} color="#3D3E82" />
                    <FaBuilding size={20} color="#999" />
                    <FaEnvelope size={20} color="#999" />
                    <FaCog size={20} color="#999" />
                    <FaClipboardList size={20} color="#999" />
                </div>

                {/* Offcanvas Sidebar */}
                <Offcanvas
                    show={show}
                    onHide={handleClose}
                    backdrop={false}
                    placement="start"
                >
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title className="d-flex align-items-center">
                          <FaMapMarkerAlt size={25} style={{ color: "#3D3E82", marginLeft: "10px" }} />
                            <span style={{ fontWeight: "bold", fontSize: "18px" }}>Profolio</span>
                        </Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <Nav className="flex-column gap-2">
                            <Nav.Link as={Link} to="/dashboard" className="text-secondary">
                                <FaHome className="me-2 text-secondary" /> Dashboard
                            </Nav.Link>
                            <Nav.Link
                                as={Link}
                                to="/PostListing"
                                className="active text-secondary"
                                style={{ background: "#e9f7ef", borderRadius: "8px" }}
                            >
                                <FaPlusCircle className="me-2" style={{ color: "#3D3E82" }} /> Post Listing
                            </Nav.Link>
                            <div className="d-flex align-items-center ms-3">
                                <FaBuilding className="me-2 text-secondary" />
                                <select
                                    className="form-select text-secondary border-0"
                                    style={{ width: "200px" }}
                                    onChange={handleChange}
                                    defaultValue=""
                                >
                                    <option value="" disabled>
                                        Visa Management
                                    </option>
                                    <option value="/MyListing">All Listing</option>
                                </select>
                            </div>
                            <Nav.Link as={Link} to="/Inbox" className="text-secondary">
                                <FaEnvelope className="me-2 text-secondary" /> Inbox
                            </Nav.Link>
                            <Nav.Link as={Link} to="/Settings" className="text-secondary">
                                <FaCog className="me-2 text-secondary" /> Settings
                            </Nav.Link>
                            <div className="d-flex align-items-center ms-3">
                                <FaBuilding className="me-2 text-secondary" />
                                <select
                                    className="form-select text-secondary border-0"
                                    style={{ width: "200px" }}
                                    onChange={handleChange}
                                    defaultValue=""
                                >
                                    <option value="" disabled>
                                        Prop Shop
                                    </option>
                                    <option value="/BuyProducts">Buy Products</option>
                                    <option value="/OrderHistory">Order History</option>
                                </select>
                            </div>
                        </Nav>
                    </Offcanvas.Body>
                </Offcanvas>
            </div>

            {/* Setting  Content */}
            <section style={{ background: "#f9fafc", minHeight: "100vh" }}>
                <Container className="py-3">
                    <Row>
                        {/* Sidebar */}
                        <Col xs={12} md={3} className="mb-3 mb-md-0">
                            <Card className="shadow-sm border-0">
                                <Card.Body className="d-flex flex-md-column flex-row gap-2">
                                    <div
                                        onClick={() => setActive("settings")}
                                        className={`d-flex align-items-center gap-2 p-2 rounded ${active === "settings"
                                                ? "bg-light text-dark fw-bold"
                                                : "text-muted"
                                            }`}
                                        style={{
                                            cursor: "pointer",
                                            color: active === "settings" ? "#3D3E82" : undefined,
                                        }}
                                    >
                                        <FaUser
                                            style={{
                                                color: active === "settings" ? "#3D3E82" : undefined,
                                            }}
                                        />
                                        <span>User Settings</span>
                                    </div>

                                    <div
                                        onClick={() => setActive("preferences")}
                                        className={`d-flex align-items-center gap-2 p-2 rounded ${active === "preferences"
                                                ? "bg-light text-dark fw-bold"
                                                : "text-muted"
                                            }`}
                                        style={{
                                            cursor: "pointer",
                                            color: active === "preferences" ? "#3D3E82" : undefined,
                                        }}
                                    >
                                        <FaSlidersH
                                            style={{
                                                color: active === "preferences" ? "#3D3E82" : undefined,
                                            }}
                                        />
                                        <span>Preferences</span>
                                    </div>

                                    <div
                                        onClick={() => setActive("password")}
                                        className={`d-flex align-items-center gap-2 p-2 rounded ${active === "password"
                                                ? "bg-light text-dark fw-bold"
                                                : "text-muted"
                                            }`}
                                        style={{
                                            cursor: "pointer",
                                            color: active === "password" ? "#3D3E82" : undefined,
                                        }}
                                    >
                                        <FaKey
                                            style={{
                                                color: active === "password" ? "#3D3E82" : undefined,
                                            }}
                                        />
                                        <span>Change Password</span>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Main Content */}
                        <Col xs={12} md={9}>
                            <Card className="shadow-sm border-0 p-3">
                                <Card.Body>
                                    {/* ✅ User Settings */}
                                    {active === "settings" && (
                                        <>
                                            <h5
                                                className="fw-bold mb-3"
                                                style={{ color: "#3D3E82" }}
                                            >
                                                User Settings
                                            </h5>
                                            <Form>
                                                <Row className="mb-3">
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>Name</Form.Label>
                                                            <Form.Control type="text" placeholder="Enter Name" />
                                                        </Form.Group>
                                                    </Col>
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>Email</Form.Label>
                                                            <Form.Control type="email" placeholder="Enter Email" />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <Row className="mb-3">
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>Mobile</Form.Label>
                                                            <Form.Control type="text" placeholder="Enter Mobile Number" />
                                                        </Form.Group>
                                                    </Col>
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>Landline</Form.Label>
                                                            <Form.Control type="text" placeholder="Enter Landline Number" />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <Row className="mb-3">
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>WhatsApp</Form.Label>
                                                            <Form.Control type="text" placeholder="Enter WhatsApp Number" />
                                                        </Form.Group>
                                                    </Col>
                                                    <Col md={6}>
                                                        <Form.Group>
                                                            <Form.Label>City</Form.Label>
                                                            <Form.Control type="text" placeholder="Enter City" />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <Row className="mb-4">
                                                    <Col md={12}>
                                                        <Form.Group>
                                                            <Form.Label>Upload Picture</Form.Label>
                                                            <Form.Control type="file" />
                                                        </Form.Group>
                                                    </Col>
                                                </Row>

                                                <div className="text-end">
                                                    <Button
                                                        style={{
                                                            backgroundColor: "#3D3E82",
                                                            borderColor: "#3D3E82",
                                                        }}
                                                        className="px-4"
                                                    >
                                                        Save Changes
                                                    </Button>
                                                </div>
                                            </Form>
                                        </>
                                    )}

                                    {/* ✅ Preferences (unchanged) */}
                                    {active === "preferences" && (
                                        <>
                                            <h5 className="fw-bold mb-3" style={{ color: "#3D3E82" }}>Travel Preferences</h5>
                                            {/* Flight Class */}
                                            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                                                <div>
                                                    <div className="fw-semibold">Flight Class</div>
                                                    <small className="text-muted">Economy, Business, or First Class</small>
                                                </div>
                                                <Form.Select style={{ maxWidth: "150px" }}>
                                                    <option>Economy</option>
                                                    <option>Business</option>
                                                    <option>First Class</option>
                                                </Form.Select>
                                            </div>

                                            {/* Meal Preferences */}
                                            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                                                <div>
                                                    <div className="fw-semibold">Meal Preferences</div>
                                                    <small className="text-muted">Select your preferred meal option</small>
                                                </div>
                                                <Form.Select style={{ maxWidth: "150px" }}>
                                                    <option>Vegetarian</option>
                                                    <option>Non-Vegetarian</option>
                                                    <option>Vegan</option>
                                                    <option>Gluten-Free</option>
                                                </Form.Select>
                                            </div>

                                            {/* Notifications */}
                                            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                                                <div>
                                                    <div className="fw-semibold">Travel Notifications</div>
                                                    <small className="text-muted">Receive updates about your trips</small>
                                                </div>
                                                <Form.Check type="switch" id="travelNotifications" />
                                            </div>

                                            {/* Save Button */}
                                            <div className="text-end mt-4">
                                                <Button style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }} className="px-4">
                                                    Save Preferences
                                                </Button>
                                            </div>
                                        </>
                                    )}

                                    {/* ✅ Change Password */}
                                    {active === "password" && (
                                        <>
                                            <h5
                                                className="fw-bold mb-3"
                                                style={{ color: "#3D3E82" }}
                                            >
                                                Change Password
                                            </h5>
                                            <Form>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Current Password</Form.Label>
                                                    <Form.Control type="password" placeholder="Enter Current Password" />
                                                </Form.Group>

                                                <Form.Group className="mb-3">
                                                    <Form.Label>New Password</Form.Label>
                                                    <Form.Control type="password" placeholder="Enter New Password" />
                                                </Form.Group>

                                                <Form.Group className="mb-3">
                                                    <Form.Label>Confirm Password</Form.Label>
                                                    <Form.Control type="password" placeholder="Confirm New Password" />
                                                </Form.Group>

                                                <div className="text-end mt-4">
                                                    <Button
                                                        style={{
                                                            backgroundColor: "#3D3E82",
                                                            borderColor: "#3D3E82",
                                                        }}
                                                        className="px-4"
                                                    >
                                                        Save Changes
                                                    </Button>
                                                </div>
                                            </Form>
                                        </>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>



        </>
    );
}
