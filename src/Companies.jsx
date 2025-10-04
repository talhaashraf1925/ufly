import React, { useState, useCallback, useEffect } from 'react';
import { Container, Row, Col, Form, Button, InputGroup, Badge, Card } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from 'react-icons/fa';
import { faFacebookF, faInstagram, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faHome } from "@fortawesome/free-solid-svg-icons";
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { Link } from "react-router-dom";


function Companies() {
    const agencies = [
        {
            name: 'The Tour Agency',
            tours: 356,
            activities: 248,
            image: '/images/a1.png',
        },
        {
            name: 'Company Name',
            tours: 356,
            activities: 248,
            image: '/images/a2.png',
        },
        {
            name: 'Company Name',
            tours: 356,
            activities: 248,
            image: '/images/a3.png',
        },
        {
            name: 'Company Name',
            tours: 356,
            activities: 248,
            image: '/images/a4.png',
        },
        {
            name: 'The Tour Agency',
            tours: 356,
            activities: 248,
            image: '/images/a5.png',
        },
        {
            name: 'The Tour Agency',
            tours: 356,
            activities: 248,
            image: '/images/a6.png',
        },
        {
            name: 'The Tour Agency',
            tours: 356,
            activities: 248,
            image: '/images/a7.png',
        },
        {
            name: 'The Tour Agency',
            tours: 356,
            activities: 248,
            image: '/images/a7.png',
        },
    ];

    const categories = Array(6).fill('Company Logo');

    // swiper 
    //   Titinium agecie 
    const titiniumagencies = [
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

    // testimonials 
    const testimonials = [
        {
            name: 'Sara Mehend',
            title: 'Jeddar',
            text: 'I’ve been using this booking platform for several years now. The UI is excellent and it’s incredibly easy to use. I’ve recommended it to friends and family.',
            avatar: '/images/testimonial1.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        {
            name: 'Ahmed John',
            title: 'Cairo',
            text: 'This booking tool has revolutionized how we travel. From start to finish, the process is smooth and efficient. Plus, their customer service is amazing.',
            avatar: '/images/testimonial2.png',
        },
        // Add more testimonials as needed...
    ];

    // city and location 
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
    return (
        <>
            {/* section 1 */}
            <section className='discovery'>
                <div
                    className="hero-section d-flex flex-column justify-content-center align-items-center text-white text-center"
                    style={{
                        backgroundImage: `url('/images/company.jpg')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        minHeight: '90vh',
                        position: 'relative',
                    }}
                >
                    {/* Overlay (optional) */}
                    <div
                        style={{
                            background: 'rgba(0, 0, 0, 0.6)',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 1,
                        }}
                    ></div>

                    <Container style={{ zIndex: 2 }}>
                        <Button
                            variant="warning"
                            className="fw-semibold mb-3 px-4 py-2 rounded-pill text-dark"
                        >
                            Discovery the World
                        </Button>

                        <h1 className="fw-bold display-4">
                            Unleash Your Wanderlust <br />
                            Book Your Next Journey
                        </h1>

                        <p className="lead text-white-50 mt-3">
                            Crafting Exceptional Journeys. Your Global Escape Planner. Unleash Your Wanderlust. <br />
                            Seamless Travel, Extraordinary Adventures
                        </p>

                        {/* Search Form */}
                        <div className="bg-white shadow p-3 rounded-4 mt-5" style={{ maxWidth: '95%', margin: '0 auto' }}>
                            <Form>
                                <Row className="g-2 align-items-center">
                                    {/* City */}
                                    <Col md={2}>
                                        <Form.Group>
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
                                    <Col md={3} className="position-relative">
                                        <Form.Group>
                                            <Form.Control
                                                type="text"
                                                placeholder="Type location here"
                                                value={locationInput}
                                                onChange={(e) => setLocationInput(e.target.value)}
                                                autoComplete="off"
                                                className="shadow-none p-2"
                                            />
                                            {loading && (
                                                <div className="position-absolute mt-1 text-muted small">
                                                    Loading...
                                                </div>
                                            )}
                                            {locationSuggestions.length > 0 && (
                                                <ul
                                                    className="list-group position-absolute w-100"
                                                    style={{
                                                        zIndex: 1000,
                                                        maxHeight: "200px",
                                                        overflowY: "auto",
                                                        top: "100%",
                                                        left: 0,
                                                    }}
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

                                    {/* Visa Type */}
                                    <Col md={3}>
                                        <Form.Group>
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

                                    {/* Company Name */}
                                    <Col md={2}>
                                        <Form.Select>
                                            <option>Company Name</option>
                                            <option>Los Angeles</option>
                                            <option>Chicago</option>
                                        </Form.Select>
                                    </Col>

                                    {/* Search Button */}
                                    <Col md={2} className="d-grid">
                                        <Button variant="" className="px-4 rounded-pill text-light" style={{ background: "#3D3E82" }}>
                                            🔍 Search
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>

                        </div>
                    </Container>
                </div>

            </section>

            {/* section 2  */}
            <section className="py-5 bg-white">
                <Container>
                    {/* Section Header */}
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
                        <div>
                            <h3 className="fw-bold">Top Categories of our Tours Agencies</h3>
                            <p className="text-muted mb-0">
                                Favorite destinations based on customer reviews
                            </p>
                        </div>
                        <Button variant="" className="rounded-pill px-4 d-flex text-light align-items-center gap-2" style={{ background: "#3D3E82" }}>
                            View More <FaArrowRight />
                        </Button>
                    </div>

                    {/* Cards Grid */}
                    <Row className="g-4 mb-5">
                        {agencies.map((agency, idx) => (
                            <Col key={idx} lg={3} md={4} sm={6} xs={12}>
                                <Link to="/Companiesdetailpage" className="text-decoration-none text-dark">
                                    <Card className="h-100 shadow-sm rounded-4 overflow-hidden position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={agency.image}
                                            alt={agency.name}
                                            style={{ height: "160px", objectFit: "cover" }}
                                        />
                                        <Card.Body>
                                            <Card.Title className="fw-bold fs-6 mb-1">{agency.name}</Card.Title>
                                            <Card.Text className="text-muted small">
                                                {agency.tours} Tours, {agency.activities} Activities
                                            </Card.Text>
                                        </Card.Body>
                                        <div className="position-absolute bottom-0 end-0 p-2">
                                            <Button variant="light" className="rounded-circle shadow-sm p-2">
                                                <FaArrowRight size={12} />
                                            </Button>
                                        </div>
                                    </Card>
                                </Link>
                            </Col>
                        ))}
                    </Row>

                    {/* Category Search */}
                    <div>
                        <h5 className="fw-bold mb-1">Search by category</h5>
                        <p className="text-muted mb-3">There are 30+ companies available</p>

                        <div className="d-flex flex-wrap gap-3">
                            {categories.map((cat, i) => (
                                <Badge
                                    key={i}
                                    bg=""
                                    text="dark"
                                    className="py-2 px-3 rounded-pill"
                                    style={{ backgroundColor: "#D4F7FF", fontSize: "0.9rem" }}
                                >
                                    {cat}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>


            {/* Titinium Agencies  */}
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
                        {titiniumagencies.map((agency, index) => (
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

            {/* testimonials  */}
            <section className="py-5 bg-white">
                <Container>
                    <div className="d-flex justify-content-between align-items-start mb-4">
                        <div>
                            <h3 className="fw-bold">They Love Travila</h3>
                            <p className="text-muted">What our clients are saying about us?</p>
                        </div>
                        {/* Optional Swiper controls can go here */}
                    </div>

                    <Swiper
                        spaceBetween={20}
                        slidesPerView={4}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            992: { slidesPerView: 3 },
                            1200: { slidesPerView: 4 },
                        }}
                    >
                        {testimonials.map((review, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="p-3 border rounded-4 h-100 shadow-sm bg-light">
                                    <h6 className="fw-bold">The best booking system</h6>
                                    <p className="text-muted small">{review.text}</p>

                                    <div className="d-flex align-items-center mt-3">
                                        <img
                                            src={review.avatar}
                                            alt={review.name}
                                            className="rounded-circle"
                                            width="40"
                                            height="40"
                                        />
                                        <div className="ms-2">
                                            <div className="fw-semibold small">{review.name}</div>
                                            <div className="text-muted small">{review.title}</div>
                                        </div>
                                    </div>

                                    <div className="text-warning mt-2">
                                        {Array(5)
                                            .fill()
                                            .map((_, i) => (
                                                <FaStar key={i} size={14} />
                                            ))}
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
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
    )
}
export default Companies
