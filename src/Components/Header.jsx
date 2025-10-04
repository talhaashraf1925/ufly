import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Modal,
  Button,
  Form,
  FloatingLabel,
  Row,
  Col,
  InputGroup,
} from "react-bootstrap";
import { BsPersonCircle } from "react-icons/bs";
import { FaCog, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaLock, FaFacebookF, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import "./Header.css";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLoginClose = () => setShowLogin(false);
  const handleLoginShow = () => setShowLogin(true);

  const handleRegisterClose = () => setShowRegister(false);
  const handleRegisterShow = () => setShowRegister(true);
  const [show, setShow] = useState(false);
  const [language, setLanguage] = useState("English (Original)");
  const [country, setCountry] = useState("Pakistan");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Language: ${language}\nCountry: ${country}`);
    setShow(false);
  };

  //  Profile Buttons 
  // Profile modal state
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleProfileClose = () => setShowProfileModal(false);
  const handleProfileShow = () => setShowProfileModal(true);

  const handleLogout = () => {
    localStorage.removeItem("token"); // example logout
    handleProfileClose();
    window.location.href = "/login"; // redirect
  };


  // register form 

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);



  return (
    <header>
      {/* Top Bar */}
      <Navbar
        expand="lg"
        className="w-100"
        style={{ backgroundColor: "#3D3E82", fontSize: "14px" }}
        variant="dark"
      >
        <Container>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/">
            <img
              src="images/logo.png"
              alt="logo"
              style={{ width: "100px", height: "60px", objectFit: "cover" }}
            />
          </Navbar.Brand>

          {/* Toggler for mobile */}
          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">
            {/* Left Nav Links */}
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/VisaCategories" className="text-light">
                Tickets
              </Nav.Link>
              <Nav.Link as={Link} to="/VisaCategories" className="text-light">
                Visa
              </Nav.Link>
              <Nav.Link as={Link} to="/VisaCategories" className="text-light">
                Hotel
              </Nav.Link>
            </Nav>

            {/* Right Side */}
            <div className="d-flex align-items-center gap-3">
              {/* Login/Register */}
              <div className="d-flex align-items-center">
                <Link
                  to="/login"
                  style={{ textDecoration: "none", color: "#fff" }}
                >
                  Login /
                </Link>
                <Link
                  to="/register"
                  style={{ textDecoration: "none" }}
                  className="text-light ms-1"
                >
                  Register
                </Link>
              </div>

              {/* Language Switch */}
              <span
                onClick={() => setShow(true)}
                style={{
                  fontFamily: "Noto Nastaliq Urdu",
                  fontSize: "18px",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                اردو
              </span>

              {/* Flag Icon */}
              <img
                onClick={() => setShow(true)}
                src="https://flagcdn.com/w40/pk.png"
                alt="Pakistan Flag"
                width="24"
                height="16"
                style={{ cursor: "pointer" }}
              />
              <Link to="/settings">
                <FaCog color="white" style={{ cursor: "pointer" }} />
              </Link>

              {/* Profile Icon */}
              {/* Profile Icon */}
              <span onClick={handleProfileShow} style={{ cursor: "pointer" }}>
                <BsPersonCircle size={18} className="text-light" />
              </span>

              {/* Profile Modal */}
              <Modal show={showProfileModal} onHide={handleProfileClose} centered>
                <Modal.Header closeButton className="border-0 pb-0">
                  <div className="d-flex align-items-center">
                    <BsPersonCircle size={36} className="me-2 text-primary" />
                    <div>
                      <h6 className="mb-0">Welcome, User</h6>
                      <small className="text-muted">Choose an option below</small>
                    </div>
                  </div>
                </Modal.Header>

                <Modal.Body>
                  <div className="list-group">
                    {/* Dashboard */}
                    <Link
                      to="/Dashboard"
                      className="list-group-item list-group-item-action d-flex align-items-center"
                      onClick={handleProfileClose}
                    >
                      📊 Dashboard
                    </Link>

                    {/* Personal Profile */}
                    <Link
                      to="/Profile"
                      className="list-group-item list-group-item-action d-flex align-items-center"
                      onClick={handleProfileClose}
                    >
                      <BsPersonCircle className="me-2" size={18} /> Personal Profile
                    </Link>

                    {/* Business Profile */}
                    <Link
                      to="/BusinessProfile"
                      className="list-group-item list-group-item-action d-flex align-items-center"
                      onClick={handleProfileClose}
                    >
                      🏢 Business Profile
                    </Link>

                    {/* Logout */}
                    <button
                      className="list-group-item list-group-item-action text-danger d-flex align-items-center"
                      onClick={handleLogout}
                    >
                      🚪 Logout
                    </button>
                  </div>
                </Modal.Body>
              </Modal>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Single Modal */}
      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
        dialogClassName="rounded-4"
      >
        <Modal.Body className="p-4">
          <h5 className="fw-bold">Select language & location</h5>

          {/* Language Section */}
          <div className="mt-4">
            <Form.Label className="fw-semibold mb-1">
              Select your language
            </Form.Label>
            <div className="text-muted small mb-2">
              The website is in English by default. Other languages are
              available with AI translation.
            </div>
            <Form.Select
              className="py-2 rounded-3"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English (Original)</option>
              <option>Afrikaans</option>
              <option>Albanian</option>
              <option>Amharic</option>
              <option>Arabic</option>
              <option>Armenian</option>
              <option>Assamese</option>
              <option>Azerbaijani</option>
              <option>Basque</option>
              <option>Belarusian</option>
              <option>Bengali</option>
              <option>Bosnian</option>
              <option>Bulgarian</option>
              <option>Burmese</option>
              <option>Catalan</option>
              <option>Cebuano</option>
              <option>Chichewa</option>
              <option>Chinese (Mandarin)</option>
              <option>Corsican</option>
              <option>Croatian</option>
              <option>Czech</option>
              <option>Danish</option>
              <option>Dari</option>
              <option>Divehi (Dhivehi / Maldivian)</option>
              <option>Dutch</option>
              <option>Dzongkha</option>
              <option>English</option>
              <option>Esperanto</option>
              <option>Estonian</option>
              <option>Ewe</option>
              <option>Filipino</option>
              <option>Finnish</option>
              <option>French</option>
              <option>Frisian</option>
              <option>Galician</option>
              <option>Georgian</option>
              <option>German</option>
              <option>Greek</option>
              <option>Gujarati</option>
              <option>Haitian Creole</option>
              <option>Hausa</option>
              <option>Hawaiian</option>
              <option>Hebrew</option>
              <option>Hindi</option>
              <option>Hmong</option>
              <option>Hungarian</option>
              <option>Icelandic</option>
              <option>Igbo</option>
              <option>Ilocano</option>
              <option>Indonesian</option>
              <option>Irish</option>
              <option>Italian</option>
              <option>Japanese</option>
              <option>Javanese</option>
              <option>Kannada</option>
              <option>Kazakh</option>
              <option>Khmer</option>
              <option>Kinyarwanda</option>
              <option>Korean</option>
              <option>Kurdish (Kurmanji & Sorani)</option>
              <option>Kyrgyz</option>
              <option>Lao</option>
              <option>Latin</option>
              <option>Latvian</option>
              <option>Lithuanian</option>
              <option>Luxembourgish</option>
              <option>Macedonian</option>
              <option>Malagasy</option>
              <option>Malay</option>
              <option>Malayalam</option>
              <option>Maltese</option>
              <option>Maori</option>
              <option>Marathi</option>
              <option>Mongolian</option>
              <option>Montenegrin</option>
              <option>Nepali</option>
              <option>Norwegian</option>
              <option>Nyanja</option>
              <option>Odia (Oriya)</option>
              <option>Oromo</option>
              <option>Pashto</option>
              <option>Persian (Farsi)</option>
              <option>Polish</option>
              <option>Portuguese</option>
              <option>Punjabi</option>
              <option>Quechua</option>
              <option>Romanian</option>
              <option>Russian</option>
              <option>Samoan</option>
              <option>Sanskrit</option>
              <option>Scottish Gaelic</option>
              <option>Serbian</option>
              <option>Sesotho</option>
              <option>Shona</option>
              <option>Sindhi</option>
              <option>Sinhala</option>
              <option>Slovak</option>
              <option>Slovenian</option>
              <option>Somali</option>
              <option>Spanish</option>
              <option>Sundanese</option>
              <option>Swahili</option>
              <option>Swedish</option>
              <option>Tajik</option>
              <option>Tamil</option>
              <option>Tatar</option>
              <option>Telugu</option>
              <option>Thai</option>
              <option>Tigrinya</option>
              <option>Tswana</option>
              <option>Turkish</option>
              <option>Turkmen</option>
              <option>Ukrainian</option>
              <option>Urdu</option>
              <option>Uyghur</option>
              <option>Uzbek</option>
              <option>Vietnamese</option>
              <option>Visayan</option>
              <option>Welsh</option>
              <option>Wolof</option>
              <option>Xhosa</option>
              <option>Yiddish</option>
              <option>Yoruba</option>
              <option>Zulu</option>
            </Form.Select>
          </div>

          {/* Country Section */}
          <div className="mt-4">
            <Form.Label className="fw-semibold mb-1">
              Select your country
            </Form.Label>
            <div className="text-muted small mb-2">
              Select your country of residence to see available brokers and
              get personalized recommendations.
            </div>
            <Form.Select
              className="py-2 rounded-3"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option>Afghanistan</option>
              <option>Albania</option>
              <option>Algeria</option>
              <option>Andorra</option>
              <option>Angola</option>
              <option>Antigua and Barbuda</option>
              <option>Argentina</option>
              <option>Armenia</option>
              <option>Australia</option>
              <option>Austria</option>
              <option>Azerbaijan</option>

              <option>Bahamas</option>
              <option>Bahrain</option>
              <option>Bangladesh</option>
              <option>Barbados</option>
              <option>Belarus</option>
              <option>Belgium</option>
              <option>Belize</option>
              <option>Benin</option>
              <option>Bhutan</option>
              <option>Bolivia</option>
              <option>Bosnia and Herzegovina</option>
              <option>Botswana</option>
              <option>Brazil</option>
              <option>Brunei</option>
              <option>Bulgaria</option>
              <option>Burkina Faso</option>
              <option>Burundi</option>

              <option>Cabo Verde</option>
              <option>Cambodia</option>
              <option>Cameroon</option>
              <option>Canada</option>
              <option>Central African Republic</option>
              <option>Chad</option>
              <option>Chile</option>
              <option>China</option>
              <option>Colombia</option>
              <option>Comoros</option>
              <option>Congo, Democratic Republic of the</option>
              <option>Congo, Republic of the</option>
              <option>Costa Rica</option>
              <option>Croatia</option>
              <option>Cuba</option>
              <option>Cyprus</option>
              <option>Czech Republic (Czechia)</option>

              <option>Denmark</option>
              <option>Djibouti</option>
              <option>Dominica</option>
              <option>Dominican Republic</option>

              <option>East Timor (Timor-Leste)</option>
              <option>Ecuador</option>
              <option>Egypt</option>
              <option>El Salvador</option>
              <option>Equatorial Guinea</option>
              <option>Eritrea</option>
              <option>Estonia</option>
              <option>Eswatini (Swaziland)</option>
              <option>Ethiopia</option>

              <option>Fiji</option>
              <option>Finland</option>
              <option>France</option>

              <option>Gabon</option>
              <option>Gambia</option>
              <option>Georgia</option>
              <option>Germany</option>
              <option>Ghana</option>
              <option>Greece</option>
              <option>Grenada</option>
              <option>Guatemala</option>
              <option>Guinea</option>
              <option>Guinea-Bissau</option>
              <option>Guyana</option>

              <option>Haiti</option>
              <option>Honduras</option>
              <option>Hungary</option>

              <option>Iceland</option>
              <option>India</option>
              <option>Indonesia</option>
              <option>Iran</option>
              <option>Iraq</option>
              <option>Ireland</option>
              <option>Israel</option>
              <option>Italy</option>

              <option>Jamaica</option>
              <option>Japan</option>
              <option>Jordan</option>

              <option>Kazakhstan</option>
              <option>Kenya</option>
              <option>Kiribati</option>
              <option>Korea, North</option>
              <option>Korea, South</option>
              <option>Kosovo</option>
              <option>Kuwait</option>
              <option>Kyrgyzstan</option>

              <option>Laos</option>
              <option>Latvia</option>
              <option>Lebanon</option>
              <option>Lesotho</option>
              <option>Liberia</option>
              <option>Libya</option>
              <option>Liechtenstein</option>
              <option>Lithuania</option>
              <option>Luxembourg</option>

              <option>Madagascar</option>
              <option>Malawi</option>
              <option>Malaysia</option>
              <option>Maldives</option>
              <option>Mali</option>
              <option>Malta</option>
              <option>Marshall Islands</option>
              <option>Mauritania</option>
              <option>Mauritius</option>
              <option>Mexico</option>
              <option>Micronesia</option>
              <option>Moldova</option>
              <option>Monaco</option>
              <option>Mongolia</option>
              <option>Montenegro</option>
              <option>Morocco</option>
              <option>Mozambique</option>
              <option>Myanmar (Burma)</option>

              <option>Namibia</option>
              <option>Nauru</option>
              <option>Nepal</option>
              <option>Netherlands</option>
              <option>New Zealand</option>
              <option>Nicaragua</option>
              <option>Niger</option>
              <option>Nigeria</option>
              <option>North Macedonia</option>
              <option>Norway</option>

              <option>Oman</option>

              <option>Pakistan</option>
              <option>Palau</option>
              <option>Panama</option>
              <option>Papua New Guinea</option>
              <option>Paraguay</option>
              <option>Peru</option>
              <option>Philippines</option>
              <option>Poland</option>
              <option>Portugal</option>

              <option>Qatar</option>

              <option>Romania</option>
              <option>Russia</option>
              <option>Rwanda</option>

              <option>Saint Kitts and Nevis</option>
              <option>Saint Lucia</option>
              <option>Saint Vincent and the Grenadines</option>
              <option>Samoa</option>
              <option>San Marino</option>
              <option>Sao Tome and Principe</option>
              <option>Saudi Arabia</option>
              <option>Senegal</option>
              <option>Serbia</option>
              <option>Seychelles</option>
              <option>Sierra Leone</option>
              <option>Singapore</option>
              <option>Slovakia</option>
              <option>Slovenia</option>
              <option>Solomon Islands</option>
              <option>Somalia</option>
              <option>South Africa</option>
              <option>South Sudan</option>
              <option>Spain</option>
              <option>Sri Lanka</option>
              <option>Sudan</option>
              <option>Suriname</option>
              <option>Sweden</option>
              <option>Switzerland</option>
              <option>Syria</option>

              <option>Taiwan</option>
              <option>Tajikistan</option>
              <option>Tanzania</option>
              <option>Thailand</option>
              <option>Togo</option>
              <option>Tonga</option>
              <option>Trinidad and Tobago</option>
              <option>Tunisia</option>
              <option>Turkey</option>
              <option>Turkmenistan</option>
              <option>Tuvalu</option>

              <option>Uganda</option>
              <option>Ukraine</option>
              <option>United Arab Emirates</option>
              <option>United Kingdom</option>
              <option>United States</option>
              <option>Uruguay</option>
              <option>Uzbekistan</option>

              <option>Vanuatu</option>
              <option>Vatican City</option>
              <option>Venezuela</option>
              <option>Vietnam</option>

              <option>Yemen</option>

              <option>Zambia</option>
              <option>Zimbabwe</option>
            </Form.Select>
          </div>

          {/* Confirm Button */}
          <Button
            type="submit"
            onClick={handleSubmit}
            className="w-100 mt-4 py-2 rounded-3 fw-semibold"
            style={{
              backgroundColor: "#3D3E82",
              border: "none",
              color: "white",
            }}
          >
            Confirm changes
          </Button>
        </Modal.Body>
      </Modal>

      {/* Bottom Menu Bar */}
      <Navbar
        expand="lg"
        style={{ backgroundColor: "#C5CBF9" }}
        className="py-3 border-0 shadow-sm"
      >
        <Container className="px-3">
          <Navbar.Toggle aria-controls="navbar-links" />
          <Navbar.Collapse id="navbar-links">
            <Nav className="ms-3 d-flex gap-lg-4 gap-2 text-center">
              <Nav.Link as={Link} to="/" className="text-dark fw-normal">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className="text-dark fw-normal">
                About Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Addposting"
                className="text-dark fw-normal"
              >
                Add Posting
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Companies"
                className="text-dark fw-normal"
              >
                Our Companies
              </Nav.Link>
              <Nav.Link as={Link} to="/Blog" className="text-dark fw-normal">
                Blog
              </Nav.Link>
              <Nav.Link as={Link} to="/VisaCategories" className="text-dark fw-normal">
                Visa Categories
              </Nav.Link>
              <Nav.Link as={Link} to="/Contact" className="text-dark fw-normal">
                Contact Us
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
