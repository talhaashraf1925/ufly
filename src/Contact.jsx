import React, { useState,  useEffect } from "react";
import { Container, Row, Col, Form, Button, Card, InputGroup } from "react-bootstrap";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { faArrowRight, faHome } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

export default function Contact() {

  // API Integration 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [submitData, setSubmitData] = useState(null); // trigger API call

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic front-end validation
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    if (!formData.subject) newErrors.subject = "Subject is required";
    if (!formData.message) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Trigger API call
      setSubmitData(formData);
    }
  };

  // API integration with useEffect
  useEffect(() => {
    if (!submitData) return;

    const sendMessage = async () => {
      try {
        const response = await fetch("https://bostangroupinc.com/api/message", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submitData),
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        setSuccessMessage("Your message has been sent successfully!");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setSubmitData(null); // reset trigger
      } catch (error) {
        setErrors({ api: "Failed to send message. Please try again later." });
        console.error(error);
        setSubmitData(null);
      }
    };

    sendMessage();
  }, [submitData]);

  return (
    <>
      {/* Hero Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #54559eff, #07c0e6ff)",
          color: "white",
          padding: "60px 0",
          textAlign: "center",
        }}
      >
        <h1 className="mb-3">Get in Touch</h1>
        <p className="mb-0" style={{ maxWidth: "600px", margin: "0 auto" }}>
          Whether you need help with your visa application, have a question, or
          just want to say hello — our team is ready to assist you.
        </p>
      </div>

      {/* Main Content */}
      <Container className="py-5">
        <Row className="g-4">
          {/* Contact Info */}
          <Col lg={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <h4 className="mb-4">Contact Information</h4>
                <p className="d-flex align-items-center mb-3">
                  <FaEnvelope className="text-primary me-2" /> support@uflye.com
                </p>
                <p className="d-flex align-items-start">
                  <FaMapMarkerAlt className="text-primary me-2 mt-1" />{" "}
                  Domanian Business Centre 8th Floor<br />
                  Office number 807 Bahria Town Karachi
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Form */}
          <Col lg={8}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <h4 className="mb-4">Send Us a Message</h4>
                <Form onSubmit={handleSubmit}>
                  {successMessage && <div className="mb-3 text-success">{successMessage}</div>}
                  {errors.api && <div className="mb-3 text-danger">{errors.api}</div>}

                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className={`shadow-none ${errors.name ? "is-invalid" : ""}`}
                      />
                      {errors.name && <div className="text-danger mt-1">{errors.name}</div>}
                    </Col>
                    <Col md={6}>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Email"
                        className={`shadow-none ${errors.email ? "is-invalid" : ""}`}
                      />
                      {errors.email && <div className="text-danger mt-1">{errors.email}</div>}
                    </Col>
                  </Row>

                  <Row className="mb-3">
                    <Col md={6}>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className={`shadow-none ${errors.phone ? "is-invalid" : ""}`}
                      />
                      {errors.phone && <div className="text-danger mt-1">{errors.phone}</div>}
                    </Col>
                    <Col md={6}>
                      <Form.Control
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        className={`shadow-none ${errors.subject ? "is-invalid" : ""}`}
                      />
                      {errors.subject && <div className="text-danger mt-1">{errors.subject}</div>}
                    </Col>
                  </Row>

                  <Form.Control
                    as="textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Your Message"
                    className={`shadow-none ${errors.message ? "is-invalid" : ""}`}
                  />
                  {errors.message && <div className="text-danger mt-1">{errors.message}</div>}

                  <Button
                    variant=""
                    type="submit"
                    className="px-5 py-2 text-light shadow-none mt-3"
                    style={{ borderRadius: "30px", background: "#3D3E82" }}
                  >
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Book your Visa  */}
      <section className="visa py-5" style={{ background: "#D7DAED" }}>
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg={5} md={12}>
              <img src="images/visa.png" alt="Visa" className="img-fluid w-100" />
            </Col>
            <Col lg={4} md={12}>
              <div>
                <h4 className="fw-bold">Book your Visa now.</h4>
                <p className="mb-0 text-muted">
                  Secure Your Visa Today — Fast, Easy, and Reliable at{" "}
                  <span className="fw-bold" style={{ cursor: "pointer" }}>uflye.com</span>
                </p>
              </div>
            </Col>
            <Col lg={3} md={12} className="text-lg-end text-md-start">
              <Link to="/Contact">
                <button className="btn bg-white rounded-pill py-2 px-4">
                  Register Now
                </button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Newsletter  */}
      <section className="newsletter py-5" style={{ background: "#BDC4F3" }}>
        <Container>
          <Row className="align-items-center text-center text-md-start gy-4">
            <Col lg={4} md={6}>
              <p className="fw-semibold mb-2">Follow Us on</p>
              <div className="d-flex justify-content-center justify-content-md-start gap-3">
                <FontAwesomeIcon icon={faLinkedinIn} className="cursor-pointer" />
                <FontAwesomeIcon icon={faFacebookF} className="cursor-pointer" />
                <FontAwesomeIcon icon={faInstagram} className="cursor-pointer" />
              </div>
            </Col>

            <Col lg={4} md={6}>
              <div className="d-flex justify-content-center justify-content-md-start gap-3">
                <FontAwesomeIcon icon={faHome} className="bg-light p-2 rounded-pill" />
                <h5 className="mb-0">Company Name</h5>
              </div>
              <div className="ms-2">
                <span className="ms-5">www.uflye.com</span>
              </div>
            </Col>

            <Col lg={4} md={12}>
              <p className="mb-2 text-center text-md-start">Subscribe to our Newsletter!</p>
              <InputGroup>
                <Form.Control type="email" placeholder="Email Address" />
                <Button variant="" style={{ background: "#3F4583", color: "white" }}>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Button>
              </InputGroup>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
