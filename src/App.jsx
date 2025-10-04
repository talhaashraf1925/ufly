import { useState, useRef, useEffect } from "react";

import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  InputGroup,
} from "react-bootstrap";
import { FaSearch, FaMapMarkerAlt, FaCheck } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import { FaArrowRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import {
  faArrowRight,
  faHome,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

function App() {
  // hero section
  const cityLocationMap = {
    Lahore: [],
    Karachi: [],
    Islamabad: [],
    Rawalpindi: [],
    Multan: [],
    Faisalabad: [],
    Peshawar: [],
    Gujranwala: [],
    Sialkot: [],
    Hyderabad: [],
    Quetta: [],
    Bahawalpur: [],
    Sargodha: [],
    Sahiwal: [],
    Abbottabad: [],
    Murree: [],
    WahCantt: [],
    Mardan: [],
    Mansehra: [],
    Jhelum: [],
    AhmedpurEast: [],
    Arifwala: [],
    Attock: [],
    Bannu: [],
    Batkhela: [],
    Bhakkar: [],
    Burewala: [],
    Chakwal: [],
    Charsadda: [],
    Chiniot: [],
    Dadu: [],
    Daska: [],
    DeraGhaziKhan: [],
    DeraIsmailKhan: [],
    Gawadar: [],
    Gujrat: [],
    Hafizabad: [],
    Haripur: [],
    Jacobabad: [],
    Jaranwala: [],
    Jhang: [],
    Kamoke: [],
    Kasur: [],
    Khairpur: [],
    Khanewal: [],
    Khanpur: [],
    Khushab: [],
    Kohat: [],
    KotAddu: [],
    Kotli: [],
    Layyah: [],
    Lodhran: [],
    MandiBahauddin: [],
    MianChannu: [],
    Mianwali: [],
    MirpurAJK: [],
    MirpurKhas: [],
    Muzaffargarh: [],
    MuzaffarabadAJK: [],
    NankanaSahib: [],
    Narowal: [],
    Nawabshah: [],
    Okara: [],
    Pakpattan: [],
    RahimYarKhan: [],
    Sadiqabad: [],
    Sheikhupura: [],
    Shikarpur: [],
    Sukkur: [],
    Swabi: [],
    Swat: [],
    TandoAdam: [],
    TandoAllahyar: [],
    Taxila: [],
    TobaTekSingh: [],
    Vehari: [],
  };


  const [selectedCity, setSelectedCity] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [filteredLocations, setFilteredLocations] = useState([]);


  // Debounced query
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBroker, setSelectedBroker] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSelectChange = (e) => {
    setSelectedBroker(e.target.value);
  };

  const handleSubmit = () => {
    if (selectedBroker) {
      alert(`You selected: ${selectedBroker}`);
      handleCloseModal();
    } else {
      alert("Please select a broker.");
    }
  };

  const [activeStep, setActiveStep] = useState(3);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(locationInput);
    }, 500); // Delay for debouncing input

    return () => clearTimeout(timer);
  }, [locationInput]);

  useEffect(() => {
    const fetchLocations = async () => {
      if (debouncedQuery.length < 2 || !selectedCity) {
        setFilteredLocations([]);
        return;
      }

      const query = `${debouncedQuery}, ${selectedCity}, Pakistan`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}&limit=500`;

      try {
        const response = await fetch(url, {
          headers: {
            "Accept-Language": "en",
            "User-Agent": "YourAppName (your@email.com)", // Nominatim recommends identifying yourself
          },
        });
        const data = await response.json();
        const locations = data.map((item) => item.display_name);
        setFilteredLocations(locations);
      } catch (error) {
        console.error("Location fetch error:", error);
        setFilteredLocations([]);
      }
    };

    fetchLocations();
  }, [debouncedQuery, selectedCity]);

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    setLocationInput("");
    setFilteredLocations([]);
  };

  const handleLocationInput = (e) => {
    setLocationInput(e.target.value);
  };

  const handleLocationClick = (location) => {
    setLocationInput(location);
    setFilteredLocations([]);
  };

  // Services Section 

  const services = [
    {
      title: "Tourist / Visitor Visas",
      image: "/images/s1.png",
      items: [
        "Tourist Visa",
        "Visit Visa (Family/Friends)",
        "Medical Treatment Visa",
        "Religious Pilgrimage Visa (e.g., Hajj, Umrah)",
        "Transit Visa",
      ],
    },
    {
      title: "Work / Employment Visas",
      image: "/images/Work.jpg",
      items: [
        "Skilled Worker Visa",
        "Temporary Work Visa",
        "Seasonal Worker Visa",
        "Work Permit Visa",
        "Intra-Company Transfer Visa",
        "Working Holiday Visa",
      ],
    },
    {
      title: "Business / Investment Visas",
      image: "/images/investment.jpg",
      items: [
        "Business Visit Visa",
        "Investor Visa",
        "Entrepreneur Visa",
        "Start-up Visa",
        "Self-Employment Visa",
      ],
    },
    {
      title: "Education/Student Visas",
      image: "/images/education.jpg",
      items: [
        "Tourist Visa",
        "Visit Visa (Family/Friends)",
        "Medical Treatment Visa",
        "Religious Pilgrimage Visa (e.g., Hajj, Umrah)",
        "Transit Visa",
      ],
    },
    {
      title: "Doctor/Medical Visas",
      image: "/images/medical.jpg",
      items: [
        "Skilled Worker Visa",
        "Temporary Work Visa",
        "Seasonal Worker Visa",
        "Work Permit Visa",
        "Intra-Company Transfer Visa",
        "Working Holiday Visa",
      ],
    },
    {
      title: "Work / Transit Visas",
      image: "/images/transit.jpg",
      items: [
        "Business Visit Visa",
        "Investor Visa",
        "Entrepreneur Visa",
        "Start-up Visa",
        "Self-Employment Visa",
      ],
    },
    {
      title: "Tour / Family Visas",
      image: "/images/family.jpg",
      items: [
        "Tourist Visa",
        "Visit Visa (Family/Friends)",
        "Medical Treatment Visa",
        "Religious Pilgrimage Visa (e.g., Hajj, Umrah)",
        "Transit Visa",
      ],
    },
    {
      title: "Work / Conference Visas",
      image: "/images/conference-speaker.jpg",
      items: [
        "Skilled Worker Visa",
        "Temporary Work Visa",
        "Seasonal Worker Visa",
        "Work Permit Visa",
        "Intra-Company Transfer Visa",
        "Working Holiday Visa",
      ],
    },
    {
      title: "Travel /Schengen Visas",
      image: "/images/schengen.webp",
      items: [
        "Business Visit Visa",
        "Investor Visa",
        "Entrepreneur Visa",
        "Start-up Visa",
        "Self-Employment Visa",
      ],
    },
  ];

  // swiper

  const agencies = [
    {
      name: "Highbrow Internationals",
      desc: "Lahore, Pakistan-wide Immigration, study abroad, business & spouse visas. 20+ saal ka tajurba.",
      logo: "/images/titinium1.gif",
      link: " https://highbrow.com.pk",
    },
    {
      name: "Azeem Mushtaq Associates",
      desc: "Lahore (aur kuch branches) Student visa consultancy for UK, USA, Canada, Australia, Europe etc.",
      logo: "/images/titinium2.webp",
      link: "https://www.azeemmushtaqassociates.com",
    },
    {
      name: "IAUK Pakistan",
      desc: "Multan, Lahore, Islamabad, etc. Study abroad consultants, visa guidance, IELTS/PTE coaching.",
      logo: "/images/titinium3.PNG",
      link: " https://immigrationadvisers.com/pakistan",
    },
    {
      name: "IVS Consultant",
      desc: "Lahore (primarily) Education immigration, study abroad for UK, USA, Europe etc.",
      logo: "/images/titinium4.png",
      link: "https://ivsconsultant.com",
    },
    {
      name: "Global Access Travel & Tourism",
      desc: "Pakistan-wide / major cities Visa consultancy + travel/tour packages + flight bookings.",
      logo: "/images/titinium5.png",
      link: " https://globalaccesstravel.com.pk",
    },
    {
      name: "Gold Touch Consultants",
      desc: "Islamabad Schengen, UK, Turkey etc., visa consultancy, document assessment.",
      logo: "/images/titinium6.png",
      link: "https://goldtouchconsultants.com",
    },
    {
      name: "Jeewa Consulting",
      desc: "Karachi (majorly) Immigration, student & visitor visas, permanent residency advice etc.",
      logo: "/images/titinium7.jpg",
      link: "  https://jeewaconsulting.com",
    },
    {
      name: "Jupiter Advisers",
      desc: "Islamabad, Rawalpindi, Karachi etc. Study abroad, immigration, fast visa services.",
      logo: "/images/titinium8.png",
      link: " https://www.jupiteradviser.com",
    },
    {
      name: "Diplomatic Travel & Tourism Services",
      desc: "Lahore (and possibly other cities) Travel management, visa processing, airline ticketing, Umrah/Hajj etc.",
      logo: "/images/titinium10.png",
      link: "https://thediplomatictravel.com",
    },
  ];

  // featured agencies
  const featuredagencies = [
    {
      name: "ISAS Consultants",
      logo: "/images/f1.webp",
      link: "https://www.isas.com.pk/",
    },
    {
      name: "Immigration Experts",
      logo: "/images/f2.png",
      link: "https://immigrationexperts.pk/",
    },
    {
      name: "IVS Consultant",
      logo: "/images/titinium4.png",
      link: "https://ivscp.com/",
    },
    {
      name: "SA Consultant",
      logo: "/images/f3.png",
      link: "https://saconsultant.pk/",
    },
    {
      name: "Sami Consultants",
      logo: "/images/f4.avif",
      link: "https://samiconsultants.com/",
    },
    {
      name: "Jeewa Consulting",
      logo: "/images/titinium7.jpg",
      link: "https://jeewaconsulting.com/",
    },
    {
      name: "Azeem Mushtaq Associates",
      logo: "/images/featured.png",
      link: "https://www.azeemmushtaqassociates.com/",
    },
    {
      name: "Highbrow Internationals",
      logo: "/images/f5.webp",
      link: "https://highbrow.com.pk/",
    },
  ];

  //  Agencies by Country 
  const country = [
    {
      name: "USA",
      country: "Usa",
      projects: "500 Projects",
      image: "/images/usa.jpg",
    },
    {
      name: "Dubai",
      country: "Pakistan",
      projects: "450 Projects",
      image: "/images/Dubai.jpg",
    },
    {
      name: "Saudi Arabia",
      country: "Pakistan",
      projects: "600 Projects",
      image: "/images/saudia.jpg",
    },
    {
      name: "Canda",
      country: "UAE",
      projects: "350 Projects",
      image: "/images/canda.jpg",
    },
    {
      name: "Australia",
      country: "Qatar",
      projects: "280 Projects",
      image: "/images/australia.jpg",
    },
    {
      name: "London",
      country: "UK",
      projects: "700 Projects",
      image: "/images/london.jpeg",
    },
  ];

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
      {/* Hero Section */}
      <section className="hero py-5 text-white" style={{ width: "100%" }}>
        <Container className="position-relative z-2 text-center px-3">
          <h1 className="fw-bold display-5 mt-5">
            Find Top Visa Travel Agents <br /> Globally
          </h1>
          <p className="fs-5">
            Search the travel and visa agents globally dealing in visa and
            tickets
          </p>

          <Row className="justify-content-center mt-5">
            <Col lg={10}>
              <div
                className="p-4 rounded text-white"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.75)" }}
              >
                <Form>
                  {/* Top Row */}
                  <Row className="g-3 align-items-center">
                    {/* City */}
                    <Col sm={6} md={4} lg={3}>
                      <Form.Select
                        value={selectedCity}
                        onChange={handleCityChange}
                        className="shadow-none p-3"
                      >
                        <option value="">Select City</option>
                        {Object.keys(cityLocationMap).map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </Form.Select>
                    </Col>

                    {/* Location */}
                    <Col sm={6} md={4} lg={7} style={{ position: "relative" }}>
                      <Form.Control
                        type="text"
                        placeholder="Enter Location"
                        value={locationInput}
                        onChange={handleLocationInput}
                        disabled={!selectedCity} // Disable until city is selected
                        className="shadow-none p-3"
                        autoComplete="off"
                      />
                      {filteredLocations.length > 0 && (
                        <div
                          className="border rounded bg-white text-dark position-absolute w-100 shadow"
                          style={{
                            maxHeight: "200px",
                            overflowY: "auto",
                            zIndex: 1000,
                          }}
                        >
                          {filteredLocations.map((loc, i) => (
                            <div
                              key={i}
                              onClick={() => handleLocationClick(loc)}
                              className="px-3 py-2 location-option border-bottom"
                              style={{ cursor: "pointer" }}
                            >
                              {loc}
                            </div>
                          ))}
                        </div>
                      )}
                    </Col>

                    {/* FIND Button */}
                    <Col sm={6} md={4} lg={2}>
                      <Button
                        className="w-100 p-3 shadow-none text-light border-0"
                        style={{ background: "#3D3E82" }}
                      >
                        FIND
                      </Button>
                    </Col>
                  </Row>

                  {/* Bottom Row — only after location is selected */}
                  {locationInput && (
                    <Row className="g-3 mt-3">
                      {/* Country */}
                      <Col xs={12} sm={6} md={6} lg={3}>
                        <Form.Select className="p-3 shadow-none">
                          <option value="">Select Country</option>
                          <option value="Afghanistan">Afghanistan</option>
                          <option value="Albania">Albania</option>
                          <option value="Algeria">Algeria</option>
                          <option value="Andorra">Andorra</option>
                          <option value="Angola">Angola</option>
                          <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                          <option value="Argentina">Argentina</option>
                          <option value="Armenia">Armenia</option>
                          <option value="Australia">Australia</option>
                          <option value="Austria">Austria</option>
                          <option value="Azerbaijan">Azerbaijan</option>
                          <option value="Bahamas">Bahamas</option>
                          <option value="Bahrain">Bahrain</option>
                          <option value="Bangladesh">Bangladesh</option>
                          <option value="Barbados">Barbados</option>
                          <option value="Belarus">Belarus</option>
                          <option value="Belgium">Belgium</option>
                          <option value="Belize">Belize</option>
                          <option value="Benin">Benin</option>
                          <option value="Bhutan">Bhutan</option>
                          <option value="Bolivia">Bolivia</option>
                          <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                          <option value="Botswana">Botswana</option>
                          <option value="Brazil">Brazil</option>
                          <option value="Brunei">Brunei</option>
                          <option value="Bulgaria">Bulgaria</option>
                          <option value="Burkina Faso">Burkina Faso</option>
                          <option value="Burundi">Burundi</option>
                          <option value="Cambodia">Cambodia</option>
                          <option value="Cameroon">Cameroon</option>
                          <option value="Canada">Canada</option>
                          <option value="Cape Verde">Cape Verde</option>
                          <option value="Central African Republic">Central African Republic</option>
                          <option value="Chad">Chad</option>
                          <option value="Chile">Chile</option>
                          <option value="China">China</option>
                          <option value="Colombia">Colombia</option>
                          <option value="Comoros">Comoros</option>
                          <option value="Costa Rica">Costa Rica</option>
                          <option value="Croatia">Croatia</option>
                          <option value="Cuba">Cuba</option>
                          <option value="Cyprus">Cyprus</option>
                          <option value="Czech Republic">Czech Republic</option>
                          <option value="Denmark">Denmark</option>
                          <option value="Djibouti">Djibouti</option>
                          <option value="Dominica">Dominica</option>
                          <option value="Dominican Republic">Dominican Republic</option>
                          <option value="Ecuador">Ecuador</option>
                          <option value="Egypt">Egypt</option>
                          <option value="El Salvador">El Salvador</option>
                          <option value="Equatorial Guinea">Equatorial Guinea</option>
                          <option value="Eritrea">Eritrea</option>
                          <option value="Estonia">Estonia</option>
                          <option value="Eswatini">Eswatini</option>
                          <option value="Ethiopia">Ethiopia</option>
                          <option value="Fiji">Fiji</option>
                          <option value="Finland">Finland</option>
                          <option value="France">France</option>
                          <option value="Gabon">Gabon</option>
                          <option value="Gambia">Gambia</option>
                          <option value="Georgia">Georgia</option>
                          <option value="Germany">Germany</option>
                          <option value="Ghana">Ghana</option>
                          <option value="Greece">Greece</option>
                          <option value="Grenada">Grenada</option>
                          <option value="Guatemala">Guatemala</option>
                          <option value="Guinea">Guinea</option>
                          <option value="Guinea-Bissau">Guinea-Bissau</option>
                          <option value="Guyana">Guyana</option>
                          <option value="Haiti">Haiti</option>
                          <option value="Honduras">Honduras</option>
                          <option value="Hungary">Hungary</option>
                          <option value="Iceland">Iceland</option>
                          <option value="India">India</option>
                          <option value="Indonesia">Indonesia</option>
                          <option value="Iran">Iran</option>
                          <option value="Iraq">Iraq</option>
                          <option value="Ireland">Ireland</option>
                          <option value="Israel">Israel</option>
                          <option value="Italy">Italy</option>
                          <option value="Jamaica">Jamaica</option>
                          <option value="Japan">Japan</option>
                          <option value="Jordan">Jordan</option>
                          <option value="Kazakhstan">Kazakhstan</option>
                          <option value="Kenya">Kenya</option>
                          <option value="Kiribati">Kiribati</option>
                          <option value="Kuwait">Kuwait</option>
                          <option value="Kyrgyzstan">Kyrgyzstan</option>
                          <option value="Laos">Laos</option>
                          <option value="Latvia">Latvia</option>
                          <option value="Lebanon">Lebanon</option>
                          <option value="Lesotho">Lesotho</option>
                          <option value="Liberia">Liberia</option>
                          <option value="Libya">Libya</option>
                          <option value="Liechtenstein">Liechtenstein</option>
                          <option value="Lithuania">Lithuania</option>
                          <option value="Luxembourg">Luxembourg</option>
                          <option value="Madagascar">Madagascar</option>
                          <option value="Malawi">Malawi</option>
                          <option value="Malaysia">Malaysia</option>
                          <option value="Maldives">Maldives</option>
                          <option value="Mali">Mali</option>
                          <option value="Malta">Malta</option>
                          <option value="Marshall Islands">Marshall Islands</option>
                          <option value="Mauritania">Mauritania</option>
                          <option value="Mauritius">Mauritius</option>
                          <option value="Mexico">Mexico</option>
                          <option value="Micronesia">Micronesia</option>
                          <option value="Moldova">Moldova</option>
                          <option value="Monaco">Monaco</option>
                          <option value="Mongolia">Mongolia</option>
                          <option value="Montenegro">Montenegro</option>
                          <option value="Morocco">Morocco</option>
                          <option value="Mozambique">Mozambique</option>
                          <option value="Myanmar">Myanmar</option>
                          <option value="Namibia">Namibia</option>
                          <option value="Nauru">Nauru</option>
                          <option value="Nepal">Nepal</option>
                          <option value="Netherlands">Netherlands</option>
                          <option value="New Zealand">New Zealand</option>
                          <option value="Nicaragua">Nicaragua</option>
                          <option value="Niger">Niger</option>
                          <option value="Nigeria">Nigeria</option>
                          <option value="North Korea">North Korea</option>
                          <option value="North Macedonia">North Macedonia</option>
                          <option value="Norway">Norway</option>
                          <option value="Oman">Oman</option>
                          <option value="Pakistan">Pakistan</option>
                          <option value="Palau">Palau</option>
                          <option value="Palestine">Palestine</option>
                          <option value="Panama">Panama</option>
                          <option value="Papua New Guinea">Papua New Guinea</option>
                          <option value="Paraguay">Paraguay</option>
                          <option value="Peru">Peru</option>
                          <option value="Philippines">Philippines</option>
                          <option value="Poland">Poland</option>
                          <option value="Portugal">Portugal</option>
                          <option value="Qatar">Qatar</option>
                          <option value="Romania">Romania</option>
                          <option value="Russia">Russia</option>
                          <option value="Rwanda">Rwanda</option>
                          <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                          <option value="Saint Lucia">Saint Lucia</option>
                          <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
                          <option value="Samoa">Samoa</option>
                          <option value="San Marino">San Marino</option>
                          <option value="Sao Tome and Principe">Sao Tome and Principe</option>
                          <option value="Saudi Arabia">Saudi Arabia</option>
                          <option value="Senegal">Senegal</option>
                          <option value="Serbia">Serbia</option>
                          <option value="Seychelles">Seychelles</option>
                          <option value="Sierra Leone">Sierra Leone</option>
                          <option value="Singapore">Singapore</option>
                          <option value="Slovakia">Slovakia</option>
                          <option value="Slovenia">Slovenia</option>
                          <option value="Solomon Islands">Solomon Islands</option>
                          <option value="Somalia">Somalia</option>
                          <option value="South Africa">South Africa</option>
                          <option value="South Korea">South Korea</option>
                          <option value="South Sudan">South Sudan</option>
                          <option value="Spain">Spain</option>
                          <option value="Sri Lanka">Sri Lanka</option>
                          <option value="Sudan">Sudan</option>
                          <option value="Suriname">Suriname</option>
                          <option value="Sweden">Sweden</option>
                          <option value="Switzerland">Switzerland</option>
                          <option value="Syria">Syria</option>
                          <option value="Taiwan">Taiwan</option>
                          <option value="Tajikistan">Tajikistan</option>
                          <option value="Tanzania">Tanzania</option>
                          <option value="Thailand">Thailand</option>
                          <option value="Togo">Togo</option>
                          <option value="Tonga">Tonga</option>
                          <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                          <option value="Tunisia">Tunisia</option>
                          <option value="Turkey">Turkey</option>
                          <option value="Turkmenistan">Turkmenistan</option>
                          <option value="Tuvalu">Tuvalu</option>
                          <option value="Uganda">Uganda</option>
                          <option value="Ukraine">Ukraine</option>
                          <option value="United Arab Emirates">United Arab Emirates</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="United States">United States</option>
                          <option value="Uruguay">Uruguay</option>
                          <option value="Uzbekistan">Uzbekistan</option>
                          <option value="Vanuatu">Vanuatu</option>
                          <option value="Vatican City">Vatican City</option>
                          <option value="Venezuela">Venezuela</option>
                          <option value="Vietnam">Vietnam</option>
                          <option value="Yemen">Yemen</option>
                          <option value="Zambia">Zambia</option>
                          <option value="Zimbabwe">Zimbabwe</option>
                        </Form.Select>
                      </Col>

                      {/* Visa Type */}
                      <Col xs={12} sm={6} md={6} lg={3}>
                        <Form.Select className="p-3 shadow-none">
                          <option value="">Visa type</option>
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
                      </Col>

                      {/* Visa Category */}
                      <Col col={12} sm={6} md={6} lg={3}>
                        <div style={{ position: "relative", overflow: "visible" }}>
                          {/* Fake Form.Select */}
                          <div
                            className="form-select p-3 shadow-none text-start"
                            style={{ cursor: "pointer" }}
                            onClick={() => setOpen((prev) => !prev)}
                          >
                            {selectedVisaCategory || "Visa Category"}
                          </div>

                          {/* Dropdown */}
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
                                color: "black"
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
                      </Col>

                      {/* All */}
                      <Col sm={6} md={4} lg={3}>
                        <Form.Select className="p-3 shadow-none">
                          <option>All</option>
                        </Form.Select>
                      </Col>
                    </Row>
                  )}
                </Form>
              </div>
            </Col>
          </Row>


        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5 bg-white text-center">
        <Container>
          <h4 className="fw-bold mb-5">Our Popular Services</h4>
          <Row className="g-4">
            {services.map((service, index) => (
              <Col key={index} xs={12} sm={6} md={4}>
                <Link
                  to="/Addpostdetailpage"
                  className="text-decoration-none text-dark"
                >
                  <Card className="h-100 shadow-sm border-0">
                    <Card.Img
                      variant="top"
                      src={service.image}
                      alt={service.title}
                      style={{
                        height: "200px",
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fw-semibold mb-3 text-start">
                        {service.title}
                      </Card.Title>
                      <ul className="list-unstyled text-start flex-grow-1">
                        {service.items.map((item, i) => (
                          <li key={i} className="mb-2 d-flex align-items-start">
                            <FaCheck className="text-success me-2 mt-1" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto text-start">
                        <Button
                          variant="light"
                          className="px-4 py-2 border text-primary d-inline-flex align-items-center gap-1"
                          style={{ backgroundColor: "#E9E6FB" }}
                        >
                          Learn more <span>&rarr;</span>
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Titinium Agencies  */}
      <section className="py-5 bg-white position-relative">
        <Container>
          <h4 className="fw-bold mb-4">Titanium Agencies</h4>
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            navigation={{
              nextEl: ".swiper-next-btn",
            }}
            breakpoints={{
              0: { slidesPerView: 1.3 },
              576: { slidesPerView: 2.3 },
              768: { slidesPerView: 3.2 },
              992: { slidesPerView: 4 },
            }}
          >
            {agencies.map((agency, index) => (
              <SwiperSlide key={index}>
                <div
                  className="py-3 px-2 border rounded-3 bg-white d-flex align-items-center gap-3 h-100"
                  style={{ minHeight: "160px" }}
                >
                  <img
                    src={agency.logo}
                    alt={agency.name}
                    width="80"
                    height="80"
                    className="img-fluid"
                  />
                  <div className="flex-grow-1">
                    <h6 className="fw-semibold mb-1">
                      <a
                        href={agency.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dark text-decoration-none"
                      >
                        {agency.name}
                      </a>
                    </h6>
                    <p className="mb-0 text-muted small">{agency.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            {/* Custom Right Arrow */}
            <div
              className="swiper-next-btn d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#8D3EFF",
                color: "#fff",
                borderRadius: "50%",
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                cursor: "pointer",
              }}
            >
              <FaArrowRight />
            </div>
          </Swiper>
        </Container>
      </section>

      {/* Featured Agencies  */}
      {/* Featured Agencies */}
      <section className="py-5 bg-white">
        <Container>
          <h4 className="fw-bold mb-4">Mazid Visa / Immigration Companies in Pakistan</h4>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
          >
            {featuredagencies.map((agency, index) => (
              <SwiperSlide key={index}>
                <div className="border rounded-3 bg-white h-100 text-center p-3 shadow-sm">
                  {/* Image on Top */}
                  <img
                    src={agency.logo}
                    alt={agency.name}
                    className="img-fluid mb-3"
                    style={{ height: "80px", objectFit: "contain" }}
                  />
                  {/* Name with Link */}
                  <h6 className="fw-semibold mb-0">
                    <a
                      href={agency.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark text-decoration-none"
                    >
                      {agency.name}
                    </a>
                  </h6>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
      </section>


      {/* Browse Agencies By  Contry */}
      <section className="py-5 bg-white">
        <Container>
          <h4 className="fw-bold mb-4">Browse Agencies By Country</h4>
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            navigation={{
              nextEl: ".swiper-next-btn",
            }}
            breakpoints={{
              0: { slidesPerView: 1.3 },
              576: { slidesPerView: 2.3 },
              768: { slidesPerView: 3.2 },
              992: { slidesPerView: 4 },
            }}
          >
            {country.map((agency, index) => (
              <SwiperSlide key={index}>
                <div className="p-4 border rounded-3 bg-white align-items-center gap-3">
                  <div>
                    {/* Agency Image */}
                    <img
                      src={agency.image}
                      alt={agency.name}
                      className="img-fluid rounded mb-3"
                      style={{ height: "150px", objectFit: "cover", width: "100%" }}
                    />
                    <h6 className="fw-semibold mb-1">{agency.name}</h6>
                    <p className="mb-0 text-muted small">{agency.projects}</p>
                  </div>
                  <div className="mt-3">
                    <span>
                      <a href="#" className="text-decoration-none">
                        View more
                      </a>
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            {/* Custom Right Arrow */}
            <div
              className="swiper-next-btn d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#8D3EFF",
                color: "#fff",
                borderRadius: "50%",
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                cursor: "pointer",
              }}
            >
              <FaArrowRight />
            </div>
          </Swiper>
        </Container>
      </section>

      {/* Book with Confidence  */}
      <section className="py-5 bg-white">
        <Container>
          <div className="text-center mb-4">
            <h3 className="fw-bold">BOOK WITH CONFIDENCE</h3>
            <p>We're with you every step of the way</p>
          </div>

          <Row className="g-4">
            {[
              {
                img: "images/c1.png",
                text: "Interest Free Monthly Payments Available",
              },
              { img: "images/c2.png", text: "Travel with confidence" },
              { img: "images/c3.png", text: "Always ATOL Protected" },
              {
                img: "images/c4.png",
                text: "UK's largest selection of worldwide holidays",
              },
              { img: "images/c5.png", text: "4.9/5 Customer Rating" },
              { img: "images/c6.png", text: "Peace of Mind Guarantee" },
            ].map((item, index) => (
              <Col key={index} xs={12} sm={6} md={4} lg={2}>
                <div className="card border-0 rounded-5 h-100">
                  <div className="card-body text-center bg-light h-100 d-flex flex-column justify-content-center">
                    <img
                      src={item.img}
                      alt={item.text}
                      className="img-fluid rounded-pill mx-auto mb-3"
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                      }}
                    />
                    <p className="mb-0 small">{item.text}</p>
                  </div>
                </div>
              </Col>
            ))}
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
export default App;
