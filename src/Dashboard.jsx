import React, { useState } from "react";
import {
    Container,
    Navbar,
    Nav,
    Button,
    Offcanvas,
    Row,
    Col,
    Card
} from "react-bootstrap";
import {
    FaHome,
    FaFire,
    FaSnowflake,
    FaStar,
    FaEye,
    FaMousePointer,
    FaPhone,
    FaWhatsapp,
    FaSms,
    FaEnvelope,
    FaChartLine,
    FaPlus,
    FaPlane,
    FaHotel,
    FaCar,
    FaUserCircle
} from "react-icons/fa";
import {
    FaBars,
    FaPlusCircle,
    FaBuilding,
    FaCog,
    FaClipboardList,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleChange = (e) => {
        const value = e.target.value;
        if (value) {
            navigate(value); // Navigate to selected page
        }
    };

    // add list Button routing 
    const [selectedCategory, setSelectedCategory] = useState("");
    const navigate = useNavigate();

    const handlePostClick = () => {
        switch (selectedCategory) {
            case "property":
                navigate("/PostListing");
                break;
            case "projects":
                navigate("/ProjectForm");
                break;
            case "business":
                navigate("/BusinessForm");
                break;
            case "construction":
                navigate("/ConstructionForm");
                break;
            case "materials":
                navigate("/MaterialForm");
                break;
            case "jobs":
                navigate("/JobForm");
                break;
            case "home":
                navigate("/HomeServicesForm");
                break;
            default:
                alert("⚠️ Please select a category first!");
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

                        {/* Post Listing Button */}
                        <Link to="/PostListing">
                            <Button variant="success" className="rounded-pill px-4 text-light" style={{ background: "#3D3E82" }}>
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

            {/* Dashboard Content */}
            <section style={{ marginLeft: "70px" }}>
                <Container fluid className="p-4 bg-light">
                    <Row className="mb-4">
                        {/* Listings Section */}
                        <Col xs={12} md={8} className="mb-3 mb-md-0">
                            <Card className="shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="fw-bold">Travel Bookings</h6>
                                    <a href="#" className="text-success fw-semibold">
                                        View all Travel Listings
                                    </a>
                                </div>
                                <Row className="text-center g-3">
                                    <Col xs={6} sm={4} md>
                                        <FaPlane color="#3D3E82" size={22} />
                                        <div className="fw-bold">Upcoming</div>
                                        <span>0</span>
                                    </Col>
                                    <Col xs={6} sm={4} md>
                                        <FaHotel color="#3D3E82" size={22} />
                                        <div>My Ads</div>
                                        <span>0</span>
                                    </Col>
                                    <Col xs={6} sm={4} md>
                                        <FaCar color="#3D3E82" size={22} />
                                        <div>Transport</div>
                                        <span>0</span>
                                    </Col>
                                    <Col xs={6} sm={4} md>
                                        <FaFire color="#3D3E82" size={22} />
                                        <div>Hot Deals</div>
                                        <span>0</span>
                                    </Col>
                                    <Col xs={6} sm={4} md>
                                        <FaStar color="#3D3E82" size={22} />
                                        <div>Recommended</div>
                                        <span>0</span>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>

                        {/* Quota Section */}
                        <Col xs={12} md={4}>
                            <Card className="shadow-sm p-3 h-100">
                                <h6 className="fw-bold">Quota and Credits</h6>
                                <div className="d-flex justify-content-between small mt-2 flex-wrap">
                                    <span className="fw-bold">Available Quota: 0</span>
                                    <span className="fw-bold">Used: 0</span>
                                    <span className="fw-bold">Total: 0</span>
                                </div>
                                <div
                                    style={{
                                        height: "5px",
                                        background: "#eee",
                                        borderRadius: "4px",
                                        marginTop: "10px",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "0%",
                                            background: "#3D3E82",
                                            height: "100%",
                                            borderRadius: "4px",
                                        }}
                                    ></div>
                                </div>
                            </Card>
                        </Col>
                    </Row>

                    {/* Analytics Section */}
                    <Row>
                        <Col xs={12}>
                            <Card className="shadow-sm p-3">
                                {/* Header with Filters */}
                                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                                    <h6 className="fw-bold">Analytics</h6>
                                    <div className="d-flex gap-2 flex-wrap">
                                        <Button size="sm" style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }}>
                                            All
                                        </Button>
                                        <Button size="sm" variant="outline-primary">
                                            Flights
                                        </Button>
                                        <Button size="sm" variant="outline-primary">
                                            Hotels
                                        </Button>
                                        <Button size="sm" variant="outline-secondary">
                                            Last 30 Days
                                        </Button>
                                    </div>
                                </div>

                                {/* Analytics Tabs Row */}
                                <div className="d-flex flex-wrap text-center border-bottom">
                                    <div
                                        className="flex-fill p-3 border-end"
                                        style={{
                                            minWidth: "120px",
                                            borderBottom: "3px solid #3D3E82",
                                        }}
                                    >
                                        <FaEye size={22} color="#3D3E82" />
                                        <h6 className="fw-bold mt-2" style={{ color: "#3D3E82" }}>Views</h6>
                                        <p className="mb-0 text-muted">0 No Data</p>
                                    </div>
                                    <div className="flex-fill p-3 border-end" style={{ minWidth: "120px" }}>
                                        <FaMousePointer size={22} color="#3D3E82" />
                                        <h6 className="fw-bold mt-2">Clicks</h6>
                                        <p className="mb-0 text-muted">0 No Data</p>
                                    </div>
                                    <div className="flex-fill p-3 border-end" style={{ minWidth: "120px" }}>
                                        <FaPhone size={22} color="#3D3E82" />
                                        <h6 className="fw-bold mt-2">Bookings</h6>
                                        <p className="mb-0 text-muted">0 No Data</p>
                                    </div>
                                    <div className="flex-fill p-3 border-end" style={{ minWidth: "120px" }}>
                                        <FaWhatsapp size={22} color="#3D3E82" />
                                        <h6 className="fw-bold mt-2">WhatsApp</h6>
                                        <p className="mb-0 text-muted">0 No Data</p>
                                    </div>
                                    <div className="flex-fill p-3" style={{ minWidth: "120px" }}>
                                        <FaEnvelope size={22} color="#3D3E82" />
                                        <h6 className="fw-bold mt-2">Emails</h6>
                                        <p className="mb-0 text-muted">0 No Data</p>
                                    </div>
                                </div>

                                {/* Bottom Section - Insights */}
                                <div className="text-center p-4">
                                    <FaChartLine size={50} color="#3D3E82" />
                                    <h6 className="fw-bold mt-3">View In-Depth Insights</h6>
                                    <p className="text-muted">
                                        See the number of views, clicks, and bookings that your travel listings have received.
                                    </p>
                                </div>
                            </Card>
                        </Col>
                    </Row>

                    {/* Recent Listings Section*/}
                    <Row className="mt-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h6 className="fw-bold">Recent Trips</h6>
                            <a
                                href="#"
                                className="text-success text-decoration-none fw-semibold"
                                style={{ fontSize: "14px" }}
                            >
                                View All Trips <span>&#8599;</span>
                            </a>
                        </div>
                        <Col xs={12}>
                            <Card className="shadow-sm p-3">
                                {/* Empty State */}
                                <div className="text-center p-5">
                                    <div
                                        style={{
                                            fontSize: "60px",
                                            color: "#dfe6e9",
                                        }}
                                    >
                                        🛫
                                    </div>
                                    <h6 className="fw-bold mt-3">No Active Trips</h6>
                                    <p className="text-muted">Your upcoming trips will appear here</p>
                                    <Link to="/AddPosting">
                                        <Button style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }}>
                                            <FaPlus className="me-2" />
                                            Add Trip
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

        </>
    );
}
