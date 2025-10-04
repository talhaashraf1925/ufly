import React, { useState } from "react";
import { Container, Navbar, Nav, Button, Offcanvas, Row, Col, Form, Tabs, Tab, Card, Badge, InputGroup } from "react-bootstrap";
import { FaBars, FaHome, FaPlusCircle, FaBuilding, FaEnvelope, FaCog, FaClipboardList, FaUserCircle } from "react-icons/fa";
import { AiOutlineEnvironment, AiOutlineHome } from "react-icons/ai";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTags, faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { faHouse, faBed, faBath, faLightbulb, faFileAlt, faT, faImage, faVideo, faEnvelope, faPhone, faMobileAlt, faCheckCircle, } from "@fortawesome/free-solid-svg-icons";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function PostListing() {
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

    const [installment, setInstallment] = useState(false);
    const [possession, setPossession] = useState(false);

    const [selectedBedroom, setSelectedBedroom] = useState("Studio");
    const [selectedBathroom, setSelectedBathroom] = useState(null);

    const bedrooms = ["Studio", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "10+"];
    const bathrooms = [1, 2, 3, 4, 5, 6, "6+"];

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


            {/* Main Content */}
            <main style={{ marginLeft: "0px" }}>
                {/* Section 1: Destination & Purpose */}
                <section className="bg-light pt-5 ms-5">
                    <Container className="py-4">
                        {/* Banner */}

                        {/* Form Section */}
                        <div className="bg-white p-4 shadow-sm rounded">
                            <Row className="gy-4 align-items-start">
                                {/* Left Icon */}
                                <Col
                                    xs={12}
                                    md={3}
                                    className="d-flex flex-column align-items-center text-center"
                                >
                                    <AiOutlineEnvironment size={30} className="mb-2" style={{ color: "#3D3E82" }} />
                                    <h6>Destination & Purpose</h6>
                                </Col>

                                {/* Right Content */}
                                <Col xs={12} md={9}>
                                    <h6>Choose Purpose</h6>
                                    <div className="d-flex flex-wrap mb-3 gap-2">
                                        <Button variant="" className="rounded-pill" style={{ background: "#3D3E82", color: "white" }}>
                                            Vacation
                                        </Button>
                                        <Button variant="" className="rounded-pill" style={{ borderColor: "#3D3E82" }}>
                                            Business
                                        </Button>
                                    </div>

                                    <h6>Select Travel Type</h6>
                                    <Tabs defaultActiveKey="flights" className="mb-3 flex-wrap">
                                        <Tab eventKey="flights" title="Flights">
                                            <div className="d-flex flex-wrap gap-2">
                                                <Button variant="" className="rounded-pill" style={{ background: "#3D3E82", color: "white" }}>
                                                    One Way
                                                </Button>
                                                <Button variant="" className="rounded-pill" style={{ borderColor: "#3D3E82" }}>
                                                    Round Trip
                                                </Button>
                                                <Button variant="" className="rounded-pill" style={{ borderColor: "#3D3E82" }}>
                                                    Multi-City
                                                </Button>
                                            </div>
                                        </Tab>
                                        <Tab eventKey="hotels" title="Hotels"></Tab>
                                        <Tab eventKey="packages" title="Packages"></Tab>
                                    </Tabs>

                                    {/* Departure City */}
                                    <Form.Group className="mt-3 mb-4">
                                        <Form.Label>Departure City</Form.Label>
                                        <Form.Select>
                                            <option>Select City</option>
                                            <option>Lahore</option>
                                            <option>Karachi</option>
                                            <option>Islamabad</option>
                                        </Form.Select>
                                    </Form.Group>

                                    {/* Destination */}
                                    <div className="mb-3">
                                        <h6 className="mb-2">Destination</h6>
                                        <Form.Select className="mb-3">
                                            <option>Select Destination</option>
                                            <option>Dubai</option>
                                            <option>London</option>
                                            <option>Istanbul</option>
                                        </Form.Select>

                                        <div
                                            className="d-flex justify-content-center align-items-center rounded position-relative"
                                            style={{
                                                height: "120px",
                                                backgroundColor: "#f8f8f8",
                                                border: "1px solid #e0e0e0",
                                            }}
                                        >
                                            <span style={{ fontSize: "24px", color: "#3D3E82" }}>✈️</span>
                                            <Button
                                                variant=""
                                                size="sm"
                                                className="position-absolute"
                                                style={{ bottom: "10px", borderColor: "#3D3E82" }}
                                            >
                                                Set Destination on Map
                                            </Button>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Container>
                </section>

                {/* Section 2: Budget & Duration */}
                <section className="py-4 bg-light ms-5">
                    <Container>
                        <Card className="py-3 shadow-sm rounded-3 border-0">
                            <Card.Body className="p-5">
                                {/* Header */}
                                <div className="d-flex align-items-center border-bottom pb-3 mb-4 flex-wrap">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3 mb-2 mb-md-0"
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faTags} style={{ color: "#3D3E82" }} />
                                    </div>
                                    <h5 className="mb-0 fw-semibold">Travel Budget & Duration</h5>
                                </div>

                                {/* Duration */}
                                <Form.Group as={Row} className="mb-4 align-items-center">
                                    <Form.Label column sm="12" md="3" className="fw-semibold">
                                        Duration
                                    </Form.Label>
                                    <Col sm="12" md="9">
                                        <Row className="g-2">
                                            <Col xs={12} md={8}>
                                                <Form.Control type="text" placeholder="Enter Days" />
                                            </Col>
                                            <Col xs={12} md={4}>
                                                <Form.Select>
                                                    <option>Days</option>
                                                    <option>Weeks</option>
                                                </Form.Select>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Form.Group>

                                {/* Budget */}
                                <Form.Group as={Row} className="mb-4 align-items-center">
                                    <Form.Label column sm="12" md="3" className="fw-semibold">
                                        Budget
                                    </Form.Label>
                                    <Col sm="12" md="9">
                                        <Row className="g-2">
                                            <Col xs={12} md={5}>
                                                <Form.Control type="text" placeholder="Enter Budget" />
                                            </Col>
                                            <Col xs={6} md={3}>
                                                <Form.Select>
                                                    <option>PKR</option>
                                                    <option>USD</option>
                                                    <option>EUR</option>
                                                </Form.Select>
                                            </Col>
                                            <Col xs={6} md={4}>
                                                <Button
                                                    variant=""
                                                    style={{ background: "#3D3E82", color: "white" }}
                                                    className="w-100 d-flex align-items-center justify-content-center"
                                                >
                                                    <FontAwesomeIcon icon={faCircleInfo} className="me-1" />
                                                    Check Deals
                                                </Button>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Form.Group>
                            </Card.Body>
                        </Card>
                    </Container>
                </section>

                {/* Section 3: Travelers & Rooms */}
                <section className="py-4 bg-light ms-5">
                    <Container>
                        <Card className="my-4 shadow-sm rounded-3 border-0">
                            <Card.Body className="p-5">
                                {/* Header */}
                                <div className="d-flex align-items-center border-bottom pb-3 mb-4">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faHouse} style={{ color: "#3D3E82" }} />
                                    </div>
                                    <h5 className="mb-0 fw-semibold">Travelers & Rooms</h5>
                                </div>

                                {/* Travelers */}
                                <div className="mb-4">
                                    <h6 className="fw-semibold mb-2">
                                        <FontAwesomeIcon icon={faBed} className="me-2" style={{ color: "#3D3E82" }} />
                                        Travelers
                                    </h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="" className="rounded-pill" style={{ borderColor: "#3D3E82" }}>1</Button>
                                        <Button variant="outline-secondary" className="rounded-pill">2</Button>
                                        <Button variant="outline-secondary" className="rounded-pill">3</Button>
                                        <Button variant="outline-secondary" className="rounded-pill">4+</Button>
                                    </div>
                                </div>

                                {/* Rooms */}
                                <div className="mb-4">
                                    <h6 className="fw-semibold mb-2">
                                        <FontAwesomeIcon icon={faBath} className="me-2" style={{ color: "#3D3E82" }} />
                                        Rooms
                                    </h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="" className="rounded-pill" style={{ borderColor: "#3D3E82" }}>1</Button>
                                        <Button variant="outline-secondary" className="rounded-pill">2</Button>
                                        <Button variant="outline-secondary" className="rounded-pill">3</Button>
                                    </div>
                                </div>

                                {/* Inclusions */}
                                <div className="mb-3 d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 className="fw-semibold mb-1">Trip Inclusions</h6>
                                        <p className="text-muted small mb-0">
                                            Add inclusions e.g. meals, airport transfers, guided tours
                                        </p>
                                    </div>
                                    <Button variant="" className="rounded-1" style={{ background: "#3D3E82", color: "white" }}>
                                        Add Inclusions
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Container>
                </section>

                {/* Section 4: Trip Information */}
                <section className="py-4 bg-light ms-5">
                    <Container>
                        <Card className="my-4 shadow-sm rounded-3 border-0">
                            <Card.Body className="p-4">
                                {/* Header */}
                                <div className="d-flex align-items-center border-bottom pb-3 mb-4">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faFileAlt} style={{ color: "#3D3E82" }} />
                                    </div>
                                    <h5 className="mb-0 fw-semibold">Trip Information</h5>
                                </div>

                                {/* Title */}
                                <div className="mb-4 d-flex align-items-start">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faT} className="text-secondary" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="fw-semibold mb-2">Trip Title</h6>
                                        <Form.Control
                                            type="text"
                                            placeholder="e.g. 5 Days in Dubai with Desert Safari"
                                        />
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="d-flex align-items-start">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faFileAlt} className="text-secondary" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="fw-semibold mb-2">Trip Description</h6>
                                        <Form.Control
                                            as="textarea"
                                            rows={3}
                                            placeholder="Describe your travel package, itinerary, and highlights"
                                        />
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Container>
                </section>

                {/* Section 5: Photos & Videos */}
                <section className="py-4 bg-light ms-5">
                    <Container>
                        <Card className="my-4 shadow-sm rounded-3 border-0">
                            <Card.Body className="p-4">
                                {/* Header */}
                                <div className="d-flex align-items-center border-bottom pb-3 mb-4">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "40px",
                                            height: "40px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faFileAlt} style={{ color: "#3D3E82" }} />
                                    </div>
                                    <h5 className="mb-0 fw-semibold">Travel Photos & Videos</h5>
                                </div>

                                {/* Upload Images */}
                                <div className="d-flex align-items-start mb-4">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faImage} className="text-secondary" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="fw-semibold mb-2">Upload Travel Photos</h6>
                                        <div
                                            className="p-3 rounded border border-dark-subtle mb-3"
                                            style={{ borderStyle: "dashed" }}
                                        >
                                            <div className="d-flex align-items-center mb-3 gap-2">
                                                <Button variant="" className="px-4 fw-semibold" style={{ background: "#3D3E82", color: "white" }}>
                                                    Upload Photos
                                                </Button>
                                                <Button variant="light" className="px-4 border">
                                                    Image Bank
                                                </Button>
                                                <small className="text-muted ms-2">
                                                    Max size 5MB, .jpg, .png only
                                                </small>
                                            </div>
                                            <ul className="mb-0 text-muted small">
                                                <li>Packages with photos get more bookings.</li>
                                                <li>Upload good quality images of destinations and activities.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Add Video */}
                                <div className="d-flex align-items-start">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded me-3"
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            background: "#f5f7fa",
                                            border: "1px solid #e6e6e6",
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faVideo} className="text-secondary" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="fw-semibold mb-2">Add Trip Videos</h6>
                                        <p className="text-muted small">
                                            Add videos of your package from Youtube. Upload on Youtube and paste the link below.
                                        </p>
                                        <Button variant="" className="px-4 fw-semibold" style={{ background: "#3D3E82", color: "white" }}>
                                            Add Video
                                        </Button>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Container>
                </section>

                {/* Section 6: Booking Contact */}
                <section className="py-4 bg-light ms-5">
                    <Container>
                        <Card className="shadow-sm border-0 rounded-3">
                            <Card.Body className="p-4">
                                <Row>
                                    {/* Left Side Label */}
                                    <Col md={3} className="border-end">
                                        <div className="d-flex flex-column align-items-center">
                                            <div
                                                className="d-flex align-items-center justify-content-center rounded mb-3"
                                                style={{
                                                    width: "48px",
                                                    height: "48px",
                                                    background: "#f5f7fa",
                                                    border: "1px solid #e6e6e6",
                                                }}
                                            >
                                                <FontAwesomeIcon icon={faCheckCircle} style={{ color: "#3D3E82" }} />
                                            </div>
                                            <h6 className="fw-semibold text-center">Booking Contact</h6>
                                        </div>
                                    </Col>

                                    {/* Right Side Fields */}
                                    <Col md={9}>
                                        <Form>
                                            {/* Email */}
                                            <Form.Group className="mb-4 d-flex align-items-center">
                                                <div
                                                    className="d-flex align-items-center justify-content-center rounded me-3"
                                                    style={{
                                                        width: "32px",
                                                        height: "32px",
                                                        background: "#f5f7fa",
                                                        border: "1px solid #e6e6e6",
                                                    }}
                                                >
                                                    <FontAwesomeIcon icon={faEnvelope} className="text-secondary" />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <Form.Label className="fw-semibold mb-1">Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        placeholder="Enter your email"
                                                        defaultValue=""
                                                    />
                                                </div>
                                            </Form.Group>

                                            {/* Mobile */}
                                            <Form.Group className="mb-4 d-flex align-items-center">
                                                <div
                                                    className="d-flex align-items-center justify-content-center rounded me-3"
                                                    style={{
                                                        width: "32px",
                                                        height: "32px",
                                                        background: "#f5f7fa",
                                                        border: "1px solid #e6e6e6",
                                                    }}
                                                >
                                                    <FontAwesomeIcon icon={faMobileAlt} className="text-secondary" />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <Form.Label className="fw-semibold mb-1">Mobile</Form.Label>
                                                    <InputGroup>
                                                        <InputGroup.Text>
                                                            <span role="img" aria-label="flag">🇵🇰</span>
                                                        </InputGroup.Text>
                                                        <Form.Control type="text" placeholder="+92" />
                                                        <Button variant="" style={{ color: "#3D3E82", borderColor: "#3D3E82" }}>+</Button>
                                                    </InputGroup>
                                                </div>
                                            </Form.Group>

                                            {/* Landline */}
                                            <Form.Group className="mb-4 d-flex align-items-center">
                                                <div
                                                    className="d-flex align-items-center justify-content-center rounded me-3"
                                                    style={{
                                                        width: "32px",
                                                        height: "32px",
                                                        background: "#f5f7fa",
                                                        border: "1px solid #e6e6e6",
                                                    }}
                                                >
                                                    <FontAwesomeIcon icon={faPhone} className="text-secondary" />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <Form.Label className="fw-semibold mb-1">Landline</Form.Label>
                                                    <InputGroup>
                                                        <InputGroup.Text>
                                                            <span role="img" aria-label="flag">🇵🇰</span>
                                                        </InputGroup.Text>
                                                        <Form.Control type="text" placeholder="+92" />
                                                    </InputGroup>
                                                </div>
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Container>
                </section>
            </main>


        </>
    );
}
