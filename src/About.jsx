import React from 'react'
import { Container, Row, Col, Card, Image, InputGroup, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faHome, faPhoneAlt } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";


function About() {
    return (
        <>
            {/* Section 1  */}
            <section className='our-journey py-5' style={{ background: '#E6E9FF', padding: '4rem 0' }}>
                <Container>
                    <Row className="align-items-center gy-3">
                        {/* Left: Text Content */}
                        <Col md={6} className="mb-4 mb-md-0">
                            <h2 className="fw-bold mb-3" style={{ color: '#333' }}>OUR JOURNEY</h2>
                            <p style={{ color: '#333' }}>
                                From a bold idea to a trusted travel platform,<span className='fw-bold' style={{ cursor: "pointer" }}> UFLYE.COM</span> was built to transform how people explore the world. We began with one belief: every traveler deserves honesty, clarity, and unforgettable experiences—without hidden costs or surprises.

                                We created a marketplace where travelers and local partners connect through verified listings, transparent pricing, and personalized recommendations. Along the way, we pioneered rigorous verification systems, grew to host thousands of stays and experiences, and fostered a community of explorers, hosts, and guides who share one mission—making travel meaningful.

                                Today, we continue our journey by expanding responsibly, offering deeper personalization, richer local insights, and tools that make planning effortless. At UFLYE, your journey starts with trust—and ends with memories worth keeping.
                            </p>

                            {/* Stats */}
                            <Row className="mt-4 gy-3">
                                <Col lg={4} md={6} sm={12} col={12}>
                                    <Card className="text-center p-3" style={{ background: '#BFC8FF', border: 'none' }}>
                                        <h5 className="fw-bold">200+</h5>
                                        <small>Happy Customers</small>
                                    </Card>
                                </Col>
                                <Col lg={4} md={6} sm={12} col={12}>
                                    <Card className="text-center p-3" style={{ background: '#BFC8FF', border: 'none' }}>
                                        <h5 className="fw-bold">10k+</h5>
                                        <small>Properties For Clients</small>
                                    </Card>
                                </Col>
                                <Col lg={4} md={6} sm={12} col={12}>
                                    <Card className="text-center p-3" style={{ background: '#BFC8FF', border: 'none' }}>
                                        <h5 className="fw-bold">16+</h5>
                                        <small>Years of Experience</small>
                                    </Card>
                                </Col>
                            </Row>
                        </Col>
                        {/* Right: Placeholder Box Instead of Image */}
                        <Col md={6} className="text-center">
                            <div
                                style={{
                                    borderRadius: '18px',
                                }}
                                className="d-flex justify-content-center align-items-center"
                            >
                                <span style={{ color: '#aaa' }}>
                                    <img src="images/our-journey.jpg" alt="" className='img-fluid w-100 rounded-5' />
                                </span>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* section 2  */}
            <section className='about-us py-5' style={{ backgroundColor: '#f8f9fa' }}>
                <Container>
                    <Row className='align-items-center gy-5'>
                        {/* Image Column */}
                        <Col lg={6} md={12} className='text-center'>
                            <img
                                src='images/aboutus.jpg'
                                alt='About Bee Haven'
                                className='img-fluid rounded-4 shadow w-100 w-md-75'
                                style={{ maxWidth: '450px' }}
                            />
                        </Col>

                        {/* Text Column */}
                        <Col lg={6} md={12}>
                            <div>
                                <h2 className='fw-bold mb-3' style={{ color: '#2c3e50' }}>
                                    About Us
                                </h2>
                                <h5 className='mb-3 text-uppercase'>
                                    <span className='fw-bold' style={{ cursor: "pointer" }}>UFLYE.COM</span> is more than just a booking site—we’re your travel partner.
                                </h5>
                                <p className='text-muted' style={{ lineHeight: '1.8', textAlign: 'justify' }}>
                                    Our platform combines the reach of a global marketplace with the expertise of local connections. Every listing is verified, every review is genuine, and every price is clear.

                                    We work closely with local hosts, guides, and businesses to deliver unique stays, curated adventures, and insider tips you won’t find anywhere else. Our customer-first support ensures that from planning to check-out, your travel is smooth, safe, and memorable.

                                    With UFLYE, you don’t just book a trip—you unlock experiences, cultures, and moments that matter.<br></br>
                                    <span className='text-primary fw-bold' style={{ cursor: 'pointer' }}>Read More</span>
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            {/* secton 3  */}
            <section className="why-us py-5" style={{ backgroundColor: '#f9f9f9' }}>
                <Container>
                    <h2 className="text-center fw-bold mb-5">Why Us</h2>
                    <Row className="align-items-center gy-5">
                        {/* Left Column */}
                        <Col lg={6} md={12}>
                            <div>
                                <h6 className="text-muted" style={{ textAlign: "justify", lineHeight: "1.8" }}>
                                    Choosing <span className='fw-bold' style={{ cursor: "pointer" }}>UFLYE.COM</span> means choosing clarity,<br></br> trust, and authenticity. Here’s why travelers prefer us:<br></br>
                                    <span className='fw-bold'> Verified & Trusted – </span>Every listing and partner goes through a strict verification process.
                                </h6>
                                <Image
                                    src="images/whyus.jpg"
                                    alt="Travel agent helping customer"
                                    className="img-fluid mt-4 rounded-4 shadow-sm"
                                />
                            </div>
                        </Col>

                        {/* Right Column */}
                        <Col lg={6} md={12}>
                            <div>
                                <p className="text-muted" style={{ textAlign: "justify", lineHeight: "1.8" }}>
                                   

                                   <span className='fw-bold'>Clear Pricing –</span> No hidden fees, no last-minute surprises—what you see is what you pay.<br></br>

                                    <span className='fw-bold'>Local Expertise – </span>Access authentic stays, local insights, and curated experiences.<br></br>

                                   <span className='fw-bold'> Smart Tools –</span> Personalized recommendations and intelligent search make planning easier.<br></br>

                                   <span className='fw-bold'>Customer-First Service –</span> We’re here for you before, during, and after your trip.


                                    At UFLYE.COM, we don’t just take you places—we help you travel with confidence.
                                </p>
                                <div className="d-flex justify-content-center justify-content-lg-start mt-4">
                                    <Image
                                        src="images/whyus2.jpg"
                                        alt="Group planning trip"
                                        className="img-fluid rounded-4 shadow-sm"
                                    // style={{ maxWidth: '70%' }}
                                    />
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            {/* section 4  */}
            <section className="FAQ py-5 bg-white">
                <Container className="text-center">
                    <h2 className="fw-bold mb-3">Frequently Asked Questions</h2>
                    <p className="text-muted mb-5">
                        Explore videos of our projects, events, and updates, showcasing the journey of turning dreams into reality with Bee Haven
                    </p>

                    <Row className="g-4">
                        {/* Video 1 */}
                        <Col lg={4} md={6} sm={12}>
                            <div className="position-relative">
                                <Image
                                    src="/images/faq2.jpg"
                                    alt="FAQ 1"
                                    fluid
                                    rounded
                                    className="shadow-sm w-100"
                                />
                                <a
                                    href="https://www.youtube.com/watch?v=VIDEO_ID_1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="position-absolute top-50 start-50 translate-middle d-flex justify-content-center align-items-center bg-white bg-opacity-75 rounded-circle"
                                    style={{ width: '70px', height: '70px' }}
                                >
                                    <FontAwesomeIcon icon={faYoutube} size="2x" color="#FF0000" />
                                </a>
                            </div>
                        </Col>

                        {/* Video 2 */}
                        <Col lg={4} md={6} sm={12}>
                            <div className="position-relative">
                                <Image
                                    src="/images/faq3.png"
                                    alt="FAQ 2"
                                    fluid
                                    rounded
                                    className="shadow-sm w-100"
                                />
                                <a
                                    href="https://www.youtube.com/watch?v=VIDEO_ID_2"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="position-absolute top-50 start-50 translate-middle d-flex justify-content-center align-items-center bg-white bg-opacity-75 rounded-circle"
                                    style={{ width: '70px', height: '70px' }}
                                >
                                    <FontAwesomeIcon icon={faYoutube} size="2x" color="#FF0000" />
                                </a>
                            </div>
                        </Col>

                        {/* Video 3 */}
                        <Col lg={4} md={6} sm={12} className="mx-md-auto">
                            <div className="position-relative">
                                <Image
                                    src="/images/faq2.png"
                                    alt="FAQ 3"
                                    fluid
                                    rounded
                                    className="shadow-sm w-100"
                                />
                                <a
                                    href="https://www.youtube.com/watch?v=VIDEO_ID_3"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="position-absolute top-50 start-50 translate-middle d-flex justify-content-center align-items-center bg-white bg-opacity-75 rounded-circle"
                                    style={{ width: '70px', height: '70px' }}
                                >
                                    <FontAwesomeIcon icon={faYoutube} size="2x" color="#FF0000" />
                                </a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            {/* Book your Visa  */}
            <section className="visa py-5" style={{ background: "#D7DAED" }}>
                <Container>
                    <Row className="align-items-center gy-4">
                        {/* Image Column */}
                        <Col lg={5} md={12}>
                            <img
                                src="images/visa.png"
                                alt="Visa"
                                className="img-fluid w-100"
                            />
                        </Col>

                        {/* Text Column */}
                        <Col lg={4} md={12}>
                            <div>
                                <h4 className="fw-bold">Book your Visa now.</h4>
                                <p className="mb-0 text-muted">
                                    Secure Your Visa Today — Fast, Easy, and Reliable at <span className='fw-bold' style={{cursor:"pointer"}}>uflye.com</span>
                                </p>
                            </div>
                        </Col>

                        {/* Button Column */}
                        <Col lg={3} md={12} className="text-lg-end text-md-start">
                            <div>
                                <Link to="/Contact">
                                    <button className="btn bg-white rounded-pill py-2 px-4">
                                        Register Now
                                    </button>
                                </Link>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Newsletter  */}
            <section className="newsletter py-5" style={{ background: "#BDC4F3" }}>
                <Container>
                    <Row className="align-items-center text-center text-md-start gy-4">
                        {/* Social Media Icons */}
                        <Col lg={4} md={6}>
                            <p className="fw-semibold mb-2">Follow Us on</p>
                            <div className="d-flex justify-content-center justify-content-md-start gap-3">
                                <FontAwesomeIcon
                                    icon={faLinkedinIn}
                                    className="cursor-pointer"
                                />
                                <FontAwesomeIcon
                                    icon={faFacebookF}
                                    className="cursor-pointer"
                                />
                                <FontAwesomeIcon
                                    icon={faInstagram}
                                    className="cursor-pointer"
                                />
                            </div>
                        </Col>

                        {/* Company Name */}
                        <Col lg={4} md={6}>
                            <div className="d-flex justify-content-center justify-content-md-start gap-3">
                                <FontAwesomeIcon
                                    icon={faHome}
                                    className="bg-light p-2 rounded-pill"
                                />
                                <h5 className="mb-0">Company Name</h5>

                            </div>
                            <div className="ms-2">
                                <span className="ms-5">www.uflye.com</span>
                            </div>
                        </Col>

                        {/* Newsletter */}
                        <Col lg={4} md={12}>
                            <p className="mb-2 text-center text-md-start">
                                Subscribe to our Newsletter!
                            </p>
                            <InputGroup>
                                <Form.Control type="email" placeholder="Email Address" />
                                <Button
                                    variant=""
                                    style={{ background: "#3F4583", color: "white" }}
                                >
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Button>
                            </InputGroup>
                        </Col>
                    </Row>
                </Container>
            </section>

        </>
    )
}
export default About
