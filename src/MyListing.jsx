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
    FaClipboardList, FaMapMarkerAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function MyListing() {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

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

            {/* MyListing  Content */}
            <section className="py-4 ms-5" style={{ backgroundColor: "#f8f9fa" }}>
                <Container className="p-3 bg-white shadow rounded position-relative">
                    {/* Filters Row */}
                    <Row className="g-2 mb-3">
                        <Col xs={12} sm={6} md={3}>
                            <Form.Control placeholder="Enter Trip ID" />
                        </Col>
                        <Col xs={12} sm={6} md={3}>
                            <Form.Select>
                                <option>Select Travel Type</option>
                            </Form.Select>
                        </Col>
                        <Col xs={12} sm={6} md={2}>
                            <Form.Select>
                                <option>Select Purpose</option>
                            </Form.Select>
                        </Col>
                        <Col xs={12} sm={6} md={2}>
                            <Form.Control type="date" placeholder="Select Date Range" />
                        </Col>
                        <Col xs={12} md={2} className="d-flex flex-wrap gap-2 justify-content-md-end justify-content-start">
                            <Button variant="link" className="fw-semibold p-0" style={{ color: "#3D3E82" }}>
                                Show More
                            </Button>
                            <Button variant="link" className="fw-semibold p-0 text-danger">
                                Clear filters
                            </Button>
                            <Button
                                variant="success"
                                className="d-flex align-items-center gap-1 mt-2 mt-md-0"
                                style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }}
                            >
                                <FaSearch /> Search
                            </Button>
                        </Col>
                    </Row>

                    {/* Tabs */}
                    <Nav
                        variant="tabs"
                        defaultActiveKey="active"
                        className="mb-3 flex-wrap justify-content-start"
                    >
                        <Nav.Item><Nav.Link eventKey="active" style={{ color: "#3D3E82" }}>Active Trips (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="pending" style={{ color: "#3D3E82" }}>Pending (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="rejected" style={{ color: "#3D3E82" }}>Rejected (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="expired" style={{ color: "#3D3E82" }}>Expired (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="deleted" style={{ color: "#3D3E82" }}>Cancelled (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="downgraded" style={{ color: "#3D3E82" }}>Downgraded (0)</Nav.Link></Nav.Item>
                        <Nav.Item><Nav.Link eventKey="inactive" style={{ color: "#3D3E82" }}>Inactive (0)</Nav.Link></Nav.Item>
                    </Nav>

                    {/* Empty State */}
                    <div className="text-center py-5">
                        <FaMapMarkerAlt size={60} className="text-muted mb-3" style={{ opacity: 0.5 }} />
                        <h5 className="fw-bold mt-3" style={{ color: "#3D3E82" }}>No Active Trips</h5>
                        <p className="text-muted">Your upcoming trips will appear here</p>
                        <Button
                            variant="success"
                            className="d-flex align-items-center gap-2 mx-auto"
                            style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }}
                        >
                            <FaPlus /> Add Trip
                        </Button>
                    </div>
                </Container>
            </section>

        </>
    );
}
