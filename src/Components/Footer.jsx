import React from 'react'
import {
  faArrowRight,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faEnvelope, faHome } from "@fortawesome/free-regular-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="text-light py-5" style={{ background: "#3F4583" }}>
        <Container fluid className="px-4 px-md-5">
          <Row className="gy-4">
            {/* Company Links */}
            <Col lg={3} md={6} sm={12}>
              <h5 className="fw-semibold mb-3">Company</h5>
              <ul className="list-unstyled">
                {[
                  "Home",
                  "About Us",
                  "Add Posting",
                  "Our Companies",
                  "Blog",
                  "Visa Categories",
                  "Contact Us",
                ].map((item, i) => (
                  <li key={i} className="mb-2 footer-link">
                    {item}
                  </li>
                ))}
              </ul>
            </Col>

            {/* Visa Type */}
            <Col lg={3} md={6} sm={12}>
              <h5 className="fw-semibold mb-3">Visa Type</h5>
              <ul className="list-unstyled">
                {[
                  "Tourist Visa",
                  "Business Visa",
                  "Student Visa",
                  "Medical Visa",
                  "Family Visa",
                  "Conference Visa",
                  "National Visa",
                ].map((item, i) => (
                  <li key={i} className="mb-2 footer-link">
                    {item}
                  </li>
                ))}
              </ul>
            </Col>

            {/* More Links */}
            <Col lg={3} md={6} sm={12}>
              <h5 className="fw-semibold mb-3">More Links</h5>
              <ul className="list-unstyled">
                {[
                  "FAQs",
                  "Help Center",
                  "Testimonials",
                  "Privacy Policy",
                  "Terms of Use",
                ].map((item, i) => (
                  <li key={i} className="mb-2 footer-link">
                    {item}
                  </li>
                ))}
              </ul>
            </Col>

            {/* Contact Info */}
            <Col lg={3} md={6} sm={12}>
              <div className="mb-3 d-flex align-items-center flex-wrap">
                <FontAwesomeIcon
                  icon={faHome}
                  className="bg-light text-dark p-2 rounded-circle me-2 mb-2"
                />
                <p className="fw-bold mb-0">Company Name</p>
              </div>
              <p className="ms-1 mb-1 text-wrap">www.uflye.com</p>
              <div className="d-flex align-items-start mb-2 flex-wrap">
                <FaMapMarkerAlt className="text-light me-2 mt-1 flex-shrink-0" />
                <div className="small">
                  <div>Domanian Business Centre 8th Floor</div>
                  <div>Office number 807, Bahria Town Karachi</div>
                </div>
              </div>
              <div className="d-flex align-items-center mt-2 flex-wrap">
                <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                <span className="small text-wrap">support@uflye.com</span>
              </div>
            </Col>
          </Row>

          {/* Bottom Copyright */}
          <div className="text-center mt-4 pt-3 border-top border-light">
            <p className="mb-0 small">
              © {new Date().getFullYear()} Company Name. All rights reserved.
            </p>
          </div>
        </Container>
      </footer>

    </>
  )
}
