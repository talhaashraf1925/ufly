import React, { useState, useCallback, useEffect } from 'react';
import { Container, Form, Row, Col, Button, Card, InputGroup } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaLandmark } from "react-icons/fa";
import { faArrowRight, faHome } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { Link } from "react-router-dom";

export default function Addposting() {
  const [formData, setFormData] = useState({});
  const [selectedTradeTypeBtn, setSelectedTradeTypeBtn] = useState("");

  const [files, setFiles] = useState([]);
  const [coverIndex, setCoverIndex] = useState(null);

  const [selectedCity, setSelectedCity] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const cityLocationMap = {
    Lahore: [], Karachi: [], Islamabad: [], Rawalpindi: [], Multan: [],
    Faisalabad: [], Peshawar: [], Gujranwala: [], Sialkot: [], Hyderabad: [],
    Quetta: [], Bahawalpur: [], Sargodha: [], Sahiwal: [], Abbottabad: [],
    Murree: [], WahCantt: [], Mardan: [], Mansehra: [], Jhelum: [],
    AhmedpurEast: [], Arifwala: [], Attock: [], Bannu: [], Batkhela: [],
    Bhakkar: [], Burewala: [], Chakwal: [], Charsadda: [], Chiniot: [],
    Dadu: [], Daska: [], DeraGhaziKhan: [], DeraIsmailKhan: [], Gawadar: [],
    Gujrat: [], Hafizabad: [], Haripur: [], Jacobabad: [], Jaranwala: [],
    Jhang: [], Kamoke: [], Kasur: [], Khairpur: [], Khanewal: [],
    Khanpur: [], Khushab: [], Kohat: [], KotAddu: [], Kotli: [],
    Layyah: [], Lodhran: [], MandiBahauddin: [], MianChannu: [], Mianwali: [],
    MirpurAJK: [], MirpurKhas: [], Muzaffargarh: [], MuzaffarabadAJK: [],
    NankanaSahib: [], Narowal: [], Nawabshah: [], Okara: [], Pakpattan: [],
    RahimYarKhan: [], Sadiqabad: [], Sheikhupura: [], Shikarpur: [], Sukkur: [],
    Swabi: [], Swat: [], TandoAdam: [], TandoAllahyar: [], Taxila: [],
    TobaTekSingh: [], Vehari: [],
  };

  const handleTradeTypeSelect = (type) => setSelectedTradeTypeBtn(type);

  const onDrop = useCallback((acceptedFiles) => {
    const mapped = acceptedFiles.map(file =>
      Object.assign(file, { preview: URL.createObjectURL(file) })
    );
    setFiles(curr => [...curr, ...mapped]);
    if (coverIndex === null && mapped.length) setCoverIndex(0);
  }, [coverIndex]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop
  });

  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  useEffect(() => {
    if (!selectedCity || locationInput.length < 3) {
      setLocationSuggestions([]);
      return;
    }

    const fetchLocations = async () => {
      setLoading(true);
      try {
        const query = `${locationInput}, ${selectedCity}, Pakistan`;
        const url = `https://corsproxy.io/?https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5&addressdetails=1&countrycodes=pk`;

        const res = await fetch(url);
        const data = await res.json();
        const suggestions = data.map((loc) => loc.display_name);
        setLocationSuggestions(suggestions);
      } catch (err) {
        console.error("Error fetching location suggestions:", err);
        setLocationSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(fetchLocations, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [locationInput, selectedCity]);

  useEffect(() => {
    setSelectedLocation('');
    setLocationInput('');
    setLocationSuggestions([]);
  }, [selectedCity]);

  const handleLocationSelect = (loc) => {
    setLocationInput(loc);
    setLocationSuggestions([]);
    setSelectedLocation(loc);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Visa Categories 
  // Visa Categories 
  const [open, setOpen] = useState(false);
  const [selectedVisaCategory, setSelectedVisaCategory] = useState("");

  const visaCategories = {
    "Tourist Visas": [
      "Single-entry tourist visa",
      "Multiple-entry tourist visa",
      "Visa-free or Visa on Arrival (VOA)",
      "e-Visa (Electronic Tourist Visa)",
    ],
    "Business Visas": [
      "Business visitor visa",
      "Short-term business visa",
      "Investor visa",
      "Startup visa",
      "Trade mission visa",
    ],
    "Work Visas": [
      "Skilled worker visa (e.g., H-1B USA, Tier 2 UK, 482 Australia)",
      "Temporary work visa",
      "Seasonal/agricultural worker visa",
      "Intra-company transfer visa (e.g., L-1 USA)",
      "Freelancer or digital nomad visa",
    ],
    "Student Visas": [
      "Short-term student visa",
      "Long-term student visa (e.g., F-1 USA, Tier 4 UK)",
      "Vocational training visa",
      "Exchange program visa (e.g., J-1 USA)",
    ],
    "Family & Marriage Visas": [
      "Spouse or partner visa",
      "Fiancé(e) visa",
      "Dependent child visa",
      "Parent visa",
      "Adoption visa",
    ],
    "Immigration/Residency Visas": [
      "Permanent resident visa (PR)",
      "Green Card (USA)",
      "Skilled immigration visa (Canada Express Entry, Australia GSM)",
      "Points-based immigration visa",
      "Retirement visa",
      "Investor/Golden visa",
    ],
    "Refugee, Asylum & Humanitarian Visas": [
      "Asylum seeker visa",
      "Humanitarian protection visa",
      "Temporary protection visa",
      "Refugee resettlement visa",
    ],
    "Transit Visas": [
      "Airport transit visa",
      "Short-term transit visa",
    ],
    "Religious / Cultural / Official Visas": [
      "Religious worker visa",
      "Missionary visa",
      "Cultural exchange visa",
      "Diplomatic and official visa",
      "UN/NGO staff visa",
    ],
    "Special Purpose Visas": [
      "Medical treatment visa",
      "Artist, performer or athlete visa",
      "Volunteer visa",
      "Journalist visa",
      "Crew member visa",
    ],
  };


  return (
    <>
      {/* section 1 */}
      <section className="add-post py-5">
        <Container>
          <div className="text-center text-light">
            <h1>
              FIND TOP TRAVEL<br />AGENCIES IN THE WORLD
            </h1>
            <p>
              Search the Trades estate agents in the world dealing in Trades for
              sale and buying.
            </p>
          </div>
        </Container>
      </section>

      {/* section 2  */}
      <section className="py-5">
        <Container>
          <h4 className="fw-bold mb-3 ms-4">Select Visa Type</h4>
          <Form className="bg-white p-4 rounded">
            <Row className="mb-4 g-4">
              {/* City */}
              <Col lg={4} md={4} sm={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">City</Form.Label>
                  <Form.Select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="shadow-none"
                  >
                    <option value="">Select City</option>
                    {Object.keys(cityLocationMap).map((city) => (
                      <option key={city} value={city}>
                        {city.replace(/([A-Z])/g, " $1").trim()}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* Location */}
              <Col lg={4} md={4} sm={12} className="position-relative">
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Location</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Type location here"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    autoComplete="off"
                    className="shadow-none"
                  />
                  {loading && <div className="position-absolute mt-1 text-muted small">Loading...</div>}
                  {locationSuggestions.length > 0 && (
                    <ul
                      className="list-group position-absolute w-100"
                      style={{ zIndex: 1000, maxHeight: "200px", overflowY: "auto" }}
                    >
                      {locationSuggestions.map((loc, i) => (
                        <li
                          key={i}
                          className="list-group-item list-group-item-action"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleLocationSelect(loc)}
                        >
                          {loc}
                        </li>
                      ))}
                    </ul>
                  )}
                </Form.Group>
              </Col>

              {/* Country */}
              <Col lg={4} md={4} sm={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Country</Form.Label>
                  <Form.Select className="shadow-none">
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SG">Singapore</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* Visa Type */}
              <Col lg={4} md={4} sm={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Visa Type</Form.Label>
                  <Form.Select className="shadow-none">
                    <option value="">Select Visa Type</option>
                    <option value="Tourist visa">Tourist visa</option>
                    <option value="Work visa">Work visa</option>
                    <option value="Business visa">Business visa</option>
                    <option value="Investment Visa">Investment Visa</option>
                    <option value="Student visa">Student visa</option>
                    <option value="Medical visa">Medical visa</option>
                    <option value="Transit visa">Transit visa</option>
                    <option value="Family visas">Family visas</option>
                    <option value="Conference visa">Conference visa</option>
                    <option value="National visa">National visa</option>
                    <option value="Schengen visa">Schengen visa</option>
                    <option value="Refugee visa">Refugee visa</option>
                    <option value="Short-term Visa">Short-term Visa</option>
                    <option value="Long-term Visa">Long-term Visa</option>
                    <option value="Other Visa">Other Visa</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* Visa Category */}
              <Col lg={4} md={4} sm={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Visa Category</Form.Label>
                  <div style={{ position: "relative", overflow: "visible" }}>
                    <div
                      className="form-select shadow-none text-start"
                      style={{ cursor: "pointer" }}
                      onClick={() => setOpen((prev) => !prev)}
                    >
                      {selectedVisaCategory || "Select Visa Category"}
                    </div>
                    {open && (
                      <div
                        style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          width: "100%",
                          background: "#fff",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                          maxHeight: "300px",
                          overflowY: "auto",
                          zIndex: 999,
                          color: "black",
                        }}
                      >
                        {Object.keys(visaCategories).map((category, idx) => (
                          <div key={idx}>
                            <strong
                              style={{
                                display: "block",
                                padding: "8px",
                                background: "#f8f9fa",
                                borderBottom: "1px solid #ddd",
                              }}
                            >
                              {category}
                            </strong>
                            {visaCategories[category].map((item, subIdx) => (
                              <div
                                key={subIdx}
                                style={{
                                  padding: "8px",
                                  cursor: "pointer",
                                  borderBottom: "1px solid #eee",
                                }}
                                onClick={() => {
                                  setSelectedVisaCategory(item);
                                  setOpen(false);
                                }}
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Form.Group>
              </Col>



              {/* Visa Title */}
              <Col lg={12}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Title</Form.Label>
                  <Form.Control type="text" placeholder="Enter Visa Title" className="shadow-none" />
                </Form.Group>
              </Col>

              {/* Visa Description */}
              <Col lg={12}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Describe your Visa offering..."
                    className="shadow-none"
                  />
                </Form.Group>
              </Col>
            </Row>


            {/* Upload Images */}
            <h6 className="fw-bold mb-3">Upload Images Of Your Asset</h6>
            <Card className="p-3 mb-4 border-0 shadow-sm" style={{ backgroundColor: "#F5F6FA" }}>
              <Row className="align-items-center g-4">
                <Col xs={12} md={6}>
                  <div className="d-flex flex-column flex-sm-row align-items-center gap-3">
                    <img src="images/cloud.png" alt="Upload" className="img-fluid" style={{ width: "80px" }} />
                    <div>
                      <label htmlFor="fileUpload" className="px-4 py-2 rounded" style={{ background: "#E4E6F6", cursor: "pointer" }}>
                        Upload Image
                      </label>
                      <input id="fileUpload" type="file" className="mt-2 ms-2 d-block" />
                      <Button variant="" className="px-4 mt-3" style={{ background: "#E4E6F6" }}>
                        Image Store
                      </Button>
                    </div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <ul className="text-start small text-muted mb-0 ps-3">
                    <li>Ads with pictures get 5x more views.</li>
                    <li>Upload good quality pictures with proper lighting.</li>
                    <li>Double click to set cover image.</li>
                  </ul>
                </Col>
              </Row>
            </Card>

            {/* Contact Info */}
            <Row className="gy-3 mt-5">
              <Col lg={4} md={4} sm={12}>
                <Form.Group>
                  <Form.Label className="fw-bold">
                    <FaEnvelope className="me-2 text-secondary" /> Email
                  </Form.Label>
                  <Form.Control type="email" placeholder="Enter Email" className="py-2 shadow-none" />
                </Form.Group>
              </Col>
              <Col lg={4} md={4} sm={12}>
                <Form.Group>
                  <Form.Label className="fw-bold">
                    <FaPhone className="me-2 text-secondary" /> Mobile
                  </Form.Label>
                  <Form.Control type="text" placeholder="Enter Mobile Number" className="py-2 shadow-none" />
                </Form.Group>
              </Col>
              <Col lg={4} md={4} sm={12}>
                <Form.Group>
                  <Form.Label className="fw-bold">
                    <FaLandmark className="me-2 text-secondary" /> Landline
                  </Form.Label>
                  <Form.Control type="text" placeholder="Enter Landline Number" className="shadow-none py-2" />
                </Form.Group>
              </Col>
            </Row>

            {/* Submit */}
            <div className="text-end mt-4">
              <Link to="/Addpostdetailpage">
                <Button
                  className="px-5 py-2 fw-semibold rounded-pill"
                  style={{ background: "#3F4583", color: "#fff" }}
                >
                  Submit
                </Button>
              </Link>
            </div>
          </Form>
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
  );
}
