import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Badge, Image, InputGroup, Button, Form } from 'react-bootstrap';
import { FaShareAlt } from 'react-icons/fa';
import { faArrowRight, faHome, faPhoneAlt } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";


function Blog() {
    const posts = [
        {
            image: 'images/Blog1.jpg',
            tags: ['Travel Guide', 'Visa Tips'],
            title: 'Tourist Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=1',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A tourist visa allows travelers to visit a foreign country for leisure, sightseeing, or to spend time with family and friends. It is usually granted for short stays and does not permit employment.',
        },

        {
            image: 'images/Work.jpg',
            tags: ['Career Abroad', 'Visa Guide'],
            title: 'Work Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=2',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A work visa allows individuals to live and work in a foreign country legally, often tied to a specific employer or job offer, and may require proof of skills or qualifications.',
        },

        {
            image: 'images/Business.jpg',
            tags: ['International Trade', 'Visa Guide'],
            title: 'Business Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=3',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A business visa is issued to individuals traveling abroad for business purposes such as meetings, or exploring investment opportunities, without engaging in local employment.',
        },

        {
            image: 'images/education.jpg',
            tags: ['Study Abroad', 'Visa Guide'],
            title: 'Student Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=1',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A student visa allows international students to live and study in a foreign country for the duration of their academic program, often with limited work rights during their stay.',
        },

        {
            image: 'images/medical.jpg',
            tags: ['Healthcare Travel', 'Visa Guide'],
            title: 'Medical Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=2',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A medical visa allows patients to travel abroad for specialized treatments, surgeries, or advanced healthcare services not available in their home country.',
        },

        {
            image: 'images/transit.jpg',
            tags: ['Travel Requirements', 'Visa Guide'],
            title: 'Transit Visa',
            author: {
                name: 'Joanna Wellick',
                avatar: 'https://i.pravatar.cc/100?img=3',
            },
            date: 'June 28, 2018',
            shares: '<1',
            excerpt:
                'A transit visa allows travelers to pass through a country for a short duration to their final destination. It is usually required when you have a layover or connecting flight in a country where entry clearance is mandatory.',
        },

        {
            image: 'images/family.jpg',
            tags: ['Immigration', 'Visa Guide'],
            title: 'Family Visa',
            shares: '<1',
            excerpt:
                'A family visa enables individuals to join close relatives living in another country, often for long-term residence. It typically applies to spouses, children, and dependent parents, allowing them to live, study, or work under certain conditions.',
        },

        {
            image: 'images/conference-speaker.jpg',
            tags: ['Business Travel', 'Visa Guide'],
            title: 'Conference Visa',
            shares: '<1',
            excerpt:
                'A conference visa is issued to individuals attending seminars, workshops, or professional gatherings abroad. It allows entry for the event’s duration and may include provisions for networking, exhibitions, and business meetings, but typically does not permit full-time employment.',
        },

        {
            image: 'images/investment.webp',
            tags: ['Business & Finance', 'Visa Guide'],
            title: 'Investment Visa',
            shares: '<1',
            excerpt:
                'An investment visa allows foreign nationals to enter a country by investing in local businesses, real estate, or government-approved projects. It typically provides long-term residency options and may lead to permanent residency or citizenship, depending on the country’s rules.',
        },
    ];
    return (
        <>
            {/* section 1  */}
            <section className='blog-hero'>
                <Container>
                    <div className='text-light text-center'>
                        <h2>INSPIRATION FOR TRAVEL BY REAL PEOPLE</h2>
                        <p>Book smart, travel simple</p>
                    </div>
                </Container>

            </section>

            {/* section 2  */}
            <section className='py-5'>
                <Container className="py-5">
                    <Row className='gy-4'>
                        {posts.map((post, idx) => (
                            <Col md={4} key={idx}>
                                <Card className="border-0 shadow-sm mb-4 h-100">
                                    <div className="position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={post.image}
                                            style={{ height: '250px', objectFit: 'cover' }}
                                        />
                                        <div className="position-absolute top-0 start-0 m-2 d-flex gap-2">
                                            {post.tags.map((tag, index) => (
                                                <Badge
                                                    key={index}
                                                    bg="light"
                                                    text="dark"
                                                    className="text-uppercase fw-semibold"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <Card.Body>
                                        <Card.Title className="fs-5 fw-bold mb-3">{post.title}</Card.Title>
                                        <Row className="align-items-center text-muted mb-2" style={{ fontSize: '0.85rem' }}>
                                            <Col xs="auto" className="d-flex align-items-center">
                                                — <FaShareAlt className="ms-1 me-1" /> {post.shares}k shares
                                            </Col>
                                        </Row>
                                        <Card.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                                            {post.excerpt}
                                        </Card.Text>
                                        <a href="#" className="fw-semibold text-decoration-none text-dark">
                                            View Post
                                        </a>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                    <div className='text-center mt-5'>
                        <button className='btn border-dark px-5'>Load More</button>
                    </div>
                </Container>

            </section>

            {/* section 3  */}
            <section className='photos py-5'>
                <div
                    style={{
                        backgroundImage: `url('images/blg.jpg')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        height: '400px',
                        position: 'relative',
                        width: '80vw',           // Full viewport width
                        marginLeft: 'calc(-40vw + 50%)', // Remove container padding (magic trick!)
                        marginRight: 'calc(-40vw + 50%)', // Remove container padding (magic trick!)
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                    }}
                >
                    <div
                        style={{
                            backgroundColor: 'rgba(0, 0, 0, 0.5)', // Overlay
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                        }}
                    ></div>

                    <Container className='text-center' style={{ zIndex: 2 }}>
                        <Badge bg="light" text="dark" className="mb-2">
                            Travel
                        </Badge>
                        <h2 className="fw-bold" style={{ fontSize: '2rem' }}>
                            Richird Norton photorealistic rendering as real photos
                        </h2>
                        <p>
                            Progressively incentivize cooperative systems through technically sound<br></br> functionalities. The credibly productive seamless data.
                        </p>
                    </Container>
                </div>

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
                                    Secure Your Visa Today — Fast, Easy, and Reliable at <span className='fw-bold' style={{ cursor: "pointer" }}>uflye.com</span>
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
export default Blog;
