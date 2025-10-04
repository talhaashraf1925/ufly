import React, { useState } from "react";
import { Container, Row, Col, Button, Card, Image, InputGroup, Form } from "react-bootstrap";
import "./index.css"
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faHome,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const visaData = {
    "Tourist Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                        alt="Tourist Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Tourist Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Tourist Visa</Card.Title>
                        <Card.Text>
                            A <strong>Tourist Visa</strong> allows individuals to visit a foreign country for leisure,
                            sightseeing, vacation, or to visit family and friends. It is typically granted for a limited
                            period and does not permit employment or long-term residence.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Tourism, holiday trips, cultural exploration, or visiting relatives.</li>
                            <li>Duration: Usually short-term, ranging from a few weeks up to six months depending on the country.</li>
                            <li>Entry Type: Single-entry or multiple-entry options may be available.</li>
                            <li>Requirements: Valid passport, proof of accommodation, travel itinerary, and sometimes financial proof.</li>
                            <li>Restrictions: Employment and long-term stays are generally prohibited under a tourist visa.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Easy to apply and obtain for most popular destinations.</li>
                            <li>Enables exploring new cultures and countries with minimal paperwork.</li>
                            <li>Often allows multiple visits within the visa’s validity if multiple-entry is granted.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we streamline your tourist visa application process by providing expert guidance
                            on documentation, country-specific requirements, and travel tips to ensure a smooth and
                            successful journey.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>

        </Card>
    ),
    "Work Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/Work.jpg"
                        alt="Work Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Work Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Work Visa</Card.Title>
                        <Card.Text>
                            A <strong>Work Visa</strong> allows individuals to live and work in a foreign country
                            for a specified period. It is typically granted to those who have secured
                            employment with a local employer or are transferring within a company’s
                            international branches.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To legally work in a foreign country under an approved employer.</li>
                            <li>Duration: Varies from short-term contracts (6–12 months) to multi-year permits.</li>
                            <li>Entry Type: Often single-entry for first issue; renewals may allow multiple entries.</li>
                            <li>Requirements: Valid job offer, work contract, proof of qualifications, and background checks.</li>
                            <li>Restrictions: Work limited to approved employer/role; changing jobs may require a new visa.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Legal authorization to earn and reside in the host country.</li>
                            <li>Opportunities for career growth in an international environment.</li>
                            <li>In some cases, eligibility for permanent residency after meeting requirements.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we guide you through the entire work visa process — from matching you
                            with the right opportunities to preparing documentation and liaising with
                            immigration authorities — ensuring a smooth transition to your new career abroad.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Business Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/Business.jpg"
                        alt="Business Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Business Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Business Visa</Card.Title>
                        <Card.Text>
                            A <strong>Business Visa</strong> allows individuals to travel to a foreign country
                            for professional or commercial purposes. It is intended for activities such as
                            attending meetings, conferences, trade fairs, or exploring investment opportunities,
                            but does not permit full-time employment in the host country.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Conduct business activities like meetings, negotiations, and market exploration.</li>
                            <li>Duration: Usually short-term, from a few days to several months, depending on the country.</li>
                            <li>Entry Type: Single-entry or multiple-entry options are often available.</li>
                            <li>Requirements: Valid passport, invitation letter from a host company, proof of business relationship, and travel itinerary.</li>
                            <li>Restrictions: Paid employment in the host country is generally prohibited.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Facilitates global networking and professional growth.</li>
                            <li>Enables participation in international trade events and exhibitions.</li>
                            <li>Often allows multiple visits for ongoing business relationships.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we simplify your business visa process by offering expert advice on
                            documentation, meeting embassy requirements, and preparing you for smooth,
                            hassle-free travel to your professional destination.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),
    "Investment Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/investment.webp"
                        alt="Investment Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Investment Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Investment Visa</Card.Title>
                        <Card.Text>
                            An <strong>Investment Visa</strong> allows individuals to reside in a foreign country
                            by making a significant financial investment, typically in real estate, businesses,
                            or government-approved funds. This visa often leads to long-term residence and, in
                            some cases, citizenship eligibility.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To attract foreign capital and stimulate economic growth.</li>
                            <li>Duration: Often long-term, with renewal options; may lead to permanent residency.</li>
                            <li>Entry Type: Typically multiple-entry to allow business and personal travel.</li>
                            <li>Requirements: Minimum investment threshold, proof of funds, background checks, and compliance with local laws.</li>
                            <li>Restrictions: Investment must be maintained for a set period to retain visa status.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Grants legal residency and, in some cases, a pathway to citizenship.</li>
                            <li>Access to better business opportunities and global mobility.</li>
                            <li>Potential for family members to obtain residency under the same application.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we assist investors in selecting the right country and investment route,
                            prepare all required documentation, and guide you through government approval processes
                            to secure your residency or citizenship through investment.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Student Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/education.jpg"
                        alt="Student Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Student Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Student Visa</Card.Title>
                        <Card.Text>
                            A <strong>Student Visa</strong> allows individuals to live in a foreign country
                            for the purpose of studying at an approved educational institution. It is
                            typically granted for the duration of the academic program and may allow
                            limited work rights depending on the host country’s regulations.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To undertake full-time studies in a recognized institution abroad.</li>
                            <li>Duration: Usually valid for the length of the course, plus a short period before and after.</li>
                            <li>Entry Type: Often multiple-entry for the duration of the visa.</li>
                            <li>Requirements: Proof of admission, valid passport, financial capability, health insurance, and sometimes a language proficiency test.</li>
                            <li>Restrictions: Primarily for study; work is either prohibited or limited to part-time hours.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Legal residence while pursuing studies abroad.</li>
                            <li>Access to quality education and international exposure.</li>
                            <li>Potential pathway to work visas or permanent residency in some countries.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we assist students in securing admission offers, preparing visa applications,
                            compiling financial documents, and understanding country-specific regulations —
                            making your study abroad journey smooth and stress-free.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Medical Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/medical.jpg"
                        alt="Medical Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Medical Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Medical Visa</Card.Title>
                        <Card.Text>
                            A <strong>Medical Visa</strong> is issued to individuals seeking medical treatment in a foreign country.
                            It enables patients to access specialized healthcare services, surgeries, or therapies that may not be
                            available in their home country.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Travel for medical consultation, treatment, surgery, or therapy.</li>
                            <li>Duration: Typically valid for the treatment period, extendable based on medical needs.</li>
                            <li>Entry Type: Often multiple-entry to allow follow-up visits.</li>
                            <li>Requirements: Valid passport, confirmed hospital/clinic appointment, medical records, and sometimes proof of funds.</li>
                            <li>Accompaniment: May allow a close relative or attendant to travel under a Medical Attendant Visa.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Access to advanced healthcare facilities abroad.</li>
                            <li>Streamlined processing for urgent or critical medical needs.</li>
                            <li>Option to be accompanied by a family member for support.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we simplify the medical visa process by coordinating with hospitals, ensuring all required
                            documents are in order, and guiding you through embassy or consulate requirements — so you can focus
                            on your recovery.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
            {/* Duplicate sections can be removed unless you actually want the same layout repeated */}
        </Card>
    ),

    "Transit Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/transit.jpg"
                        alt="Transit Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Transit Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Transit Visa</Card.Title>
                        <Card.Text>
                            A <strong>Transit Visa</strong> allows travelers to pass through a country on their way to a final destination.
                            It is intended for short stays in airports or within the country while awaiting onward travel, and does not
                            permit long-term stay or employment.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To connect flights or travel through a country en route to another destination.</li>
                            <li>Duration: Usually 24–96 hours, depending on the country’s immigration rules.</li>
                            <li>Entry Type: Single-entry, typically valid only for the transit period.</li>
                            <li>Requirements: Valid onward ticket, valid visa for the next destination (if required), and sometimes confirmed accommodation.</li>
                            <li>Restrictions: No employment or extended travel within the country.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Facilitates smooth travel between connecting destinations.</li>
                            <li>Often quicker and easier to obtain than other visa types.</li>
                            <li>Some countries offer visa-free transit for short layovers.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we assist you in determining whether you need a transit visa for your journey,
                            guide you through documentation requirements, and ensure that your connecting travel is hassle-free.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Family Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/family.jpg"
                        alt="Family Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Family Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Family Visa</Card.Title>
                        <Card.Text>
                            A <strong>Family Visa</strong> allows individuals to join close relatives in another country
                            for a temporary or long-term stay. This visa category is designed for spouses, children,
                            parents, or other eligible family members to reunite and live together under specific
                            immigration rules.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To reunite families by allowing eligible relatives to live together in one country.</li>
                            <li>Duration: Can be short-term or long-term, depending on the host country’s immigration policy.</li>
                            <li>Entry Type: Often granted as single-entry initially, with renewal or extension options.</li>
                            <li>Requirements: Proof of relationship (e.g., marriage or birth certificate), valid passport, proof of sponsor’s status/residency, and financial support evidence.</li>
                            <li>Restrictions: Work rights may be limited depending on visa type; compliance with immigration rules is essential.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Enables family members to live together without prolonged separation.</li>
                            <li>May offer pathways to permanent residency in some countries.</li>
                            <li>Often includes access to education and healthcare benefits for dependents.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we assist in navigating the family visa process by helping you gather the required
                            documents, meeting country-specific criteria, and ensuring your application is accurate
                            and complete. Our goal is to make your family reunion process smooth and stress-free.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Conference Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/conference-speaker.jpg"
                        alt="Conference Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        Conference Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Conference Visa</Card.Title>
                        <Card.Text>
                            A <strong>Conference Visa</strong> is granted to individuals invited to participate
                            in conferences, seminars, workshops, or meetings held in a foreign country.
                            This visa is typically short-term and strictly for attending the specified event.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Attending official conferences, professional meetings, seminars, or workshops.</li>
                            <li>Duration: Generally valid for the event duration plus limited travel days.</li>
                            <li>Entry Type: Often single-entry; multiple-entry may be granted in special cases.</li>
                            <li>Requirements: Invitation letter from event organizers, valid passport, proof of travel and accommodation, and sometimes financial proof.</li>
                            <li>Restrictions: Not valid for employment or unrelated travel activities.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Simplifies travel for official conference participation.</li>
                            <li>Often processed faster with proper documentation.</li>
                            <li>Can enhance professional networking and international collaboration.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we guide you through every step of your conference visa application—
                            from preparing the correct documents and meeting embassy requirements
                            to ensuring timely submission so you can focus on your event.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "National Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/national.jpg"
                        alt="National Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-danger text-white px-2 py-1 small rounded">
                        National Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">National Visa</Card.Title>
                        <Card.Text>
                            A <strong>National Visa</strong> (also known as a long-stay visa or type D visa) allows
                            individuals to reside in a foreign country for an extended period, usually for purposes
                            such as work, study, family reunification, or other long-term commitments.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Employment, higher education, family reunification, or long-term residence.</li>
                            <li>Duration: Typically valid for more than 90 days and up to one year, with possible extensions.</li>
                            <li>Entry Type: Usually single-entry initially; may allow multiple entries after residence permit issuance.</li>
                            <li>Requirements: Valid passport, proof of purpose (work contract, university admission, etc.),
                                proof of accommodation, and financial means.</li>
                            <li>Restrictions: Must comply with the host country’s residence and immigration regulations.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Grants the right to stay in the country for extended periods beyond tourist visa limits.</li>
                            <li>Allows legal employment or academic enrollment depending on visa type.</li>
                            <li>Can lead to a residence permit or permanent residency in some countries.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we guide you through the entire national visa process — from preparing
                            documents to liaising with consulates — ensuring you meet all requirements for a
                            successful long-term relocation.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Schengen Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/national.jpg" // Replace with your Schengen Visa image
                        alt="Schengen Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-primary text-white px-2 py-1 small rounded">
                        Schengen Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Schengen Visa</Card.Title>
                        <Card.Text>
                            A <strong>Schengen Visa</strong> allows travelers to visit any of the 27 European countries
                            that are part of the Schengen Area with a single visa. It is ideal for tourism, business trips,
                            or short visits to friends and family.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Access to all Schengen Area countries with one visa.</li>
                            <li>Short-term stay of up to 90 days within a 180-day period.</li>
                            <li>Valid for tourism, business, family visits, or transit purposes.</li>
                            <li>Single-entry, double-entry, and multiple-entry options available.</li>
                            <li>Requires valid passport, travel insurance, proof of accommodation, and sufficient funds.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Freedom to travel across multiple European countries without border checks.</li>
                            <li>Convenient for multi-country European tours or business trips.</li>
                            <li>Widely recognized and accepted by European embassies.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            UFlye guides you through the Schengen Visa application process, helping you prepare
                            the right documents, understand country-specific rules, and maximize your travel
                            opportunities in Europe.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Refugee Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/refuge.jpg"
                        alt="Refugee Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-warning text-dark px-2 py-1 small rounded">
                        Refugee Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Refugee Visa</Card.Title>
                        <Card.Text>
                            A <strong>Refugee Visa</strong> is granted to individuals who are fleeing persecution,
                            conflict, violence, or serious human rights violations in their home country. It allows
                            the holder to seek safety and protection in the host nation.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: To provide protection for those facing danger in their home country.</li>
                            <li>Duration: Often valid for an initial period with the possibility of extension or permanent residency.</li>
                            <li>Rights: May include the right to work, access education, and receive healthcare in the host country.</li>
                            <li>Requirements: Proof of refugee status under the 1951 Refugee Convention or national laws.</li>
                            <li>Restrictions: Travel to the home country is generally prohibited while under refugee status.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Provides safety and legal protection from persecution.</li>
                            <li>Access to humanitarian assistance and resettlement programs.</li>
                            <li>Pathway to permanent residency or citizenship in many countries.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we guide refugees and asylum seekers through the complex application process,
                            offering expertise in documentation, legal requirements, and humanitarian programs to help
                            them find a safe new home.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Short-term Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/short-term.png"
                        alt="Short-term Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-primary text-white px-2 py-1 small rounded">
                        Short-term Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Short-term Visa</Card.Title>
                        <Card.Text>
                            A <strong>Short-term Visa</strong> is issued to travelers who intend to stay in a country
                            for a brief period — usually up to 90 days — for purposes such as tourism, family visits,
                            business meetings, or short-term studies.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Tourism, business meetings, short courses, medical treatment, or family visits.</li>
                            <li>Duration: Usually valid for up to 90 days within a 180-day period.</li>
                            <li>Entry Type: Single-entry or multiple-entry depending on the issuing country.</li>
                            <li>Requirements: Valid passport, proof of funds, travel itinerary, and accommodation details.</li>
                            <li>Restrictions: Employment is not allowed under this visa type.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Quick processing times for most destinations.</li>
                            <li>Ideal for short visits without long-term commitments.</li>
                            <li>Often allows flexible travel dates within validity period.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            UFlye assists you through the entire short-term visa process — from preparing documentation,
                            fulfilling application requirements, and scheduling appointments to ensuring you meet the
                            specific criteria of your destination country.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

    "Long-term Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/short-term.png"
                        alt="Long-term Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-primary text-white px-2 py-1 small rounded">
                        Long-term Visa
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Long-term Visa</Card.Title>
                        <Card.Text>
                            A <strong>Long-term Visa</strong> allows foreign nationals to reside in a country
                            for extended periods — typically for work, study, family reunification, or
                            long-term assignments. It is usually valid for one year or more and may lead to
                            permanent residency depending on the host country's immigration policies.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Key Features:</h6>
                        <ul className="mb-3">
                            <li>Purpose: Employment, higher education, family reunification, or extended stays.</li>
                            <li>Duration: Generally 1–5 years, renewable based on eligibility and compliance.</li>
                            <li>Entry Type: Typically multiple-entry during visa validity.</li>
                            <li>Requirements: Valid passport, proof of purpose (job contract, university admission, etc.), health insurance, and sometimes police clearance.</li>
                            <li>Rights: May allow dependents to accompany the primary visa holder.</li>
                        </ul>

                        <h6 className="fw-semibold">Benefits:</h6>
                        <ul>
                            <li>Enables stable residence for work or study purposes.</li>
                            <li>May provide a pathway to permanent residency or citizenship.</li>
                            <li>Often includes benefits like access to healthcare and education.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            At UFlye, we guide you through the complex requirements of long-term visa
                            applications — from gathering the correct documentation to ensuring compliance
                            with immigration rules. Our team helps you avoid delays and maximize your
                            chances of approval.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),


    "Other Visa": (
        <Card className="visa-card shadow-sm border-0 rounded">
            <Row className="g-0 text-dark">
                <Col md={5} className="position-relative">
                    <Image
                        src="images/other visa.png"
                        alt="Other Visa"
                        fluid
                        className="rounded-start"
                    />
                    <div className="badge position-absolute top-0 start-0 m-2 bg-primary text-white px-2 py-1 small rounded">
                        Other Visa Types
                    </div>
                </Col>
                <Col md={7} className="p-3 d-flex flex-column">
                    <Card.Body className="px-0 py-0">
                        <Card.Title className="fw-bold mb-3">Other Visa Categories</Card.Title>
                        <Card.Text>
                            <strong>Other Visas</strong> cover a variety of specialized entry permits that
                            do not fall into standard tourist, business, or student categories. These visas
                            cater to unique travel purposes, legal requirements, or special situations.
                        </Card.Text>

                        <h6 className="fw-semibold mt-3">Examples:</h6>
                        <ul className="mb-3">
                            <li><strong>Transit Visa:</strong> For short stays while traveling through a country en route to another destination.</li>
                            <li><strong>Medical Visa:</strong> For individuals seeking medical treatment abroad.</li>
                            <li><strong>Working Holiday Visa:</strong> For young travelers combining tourism with temporary work opportunities.</li>
                            <li><strong>Cultural Exchange Visa:</strong> For participation in cultural, volunteer, or training programs.</li>
                            <li><strong>Diplomatic or Official Visa:</strong> For government representatives or special delegations.</li>
                        </ul>

                        <h6 className="fw-semibold">Key Features:</h6>
                        <ul>
                            <li>Purpose-specific requirements and eligibility criteria.</li>
                            <li>Duration varies based on visa type and issuing country.</li>
                            <li>May include restrictions on work, study, or movement within the country.</li>
                        </ul>

                        <h6 className="fw-semibold mt-3">How UFlye Helps:</h6>
                        <Card.Text>
                            UFlye offers tailored guidance for niche visa categories, ensuring you meet
                            documentation requirements, understand eligibility rules, and navigate
                            country-specific processes efficiently.
                        </Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    ),

};

const VisaCategories = () => {
    const [selectedCategory, setSelectedCategory] = useState("Tourist visa");

    return (
        <>
            <section className="py-5">
                <Container >
                    <h2 className="fw-bold text-center mb-4">Visa Categories</h2>

                    {/* Category Header Row */}
                    <Row className="mb-4 justify-content-center">
                        {Object.keys(visaData).map((category) => (
                            <Col key={category} xs="auto" className="mb-2">
                                <Button
                                    variant={selectedCategory === category ? undefined : undefined} // or just omit variant
                                    className={`rounded-pill px-5 ${selectedCategory === category ? "btn-custom" : "btn-custom-outline"
                                        }`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </Button>

                            </Col>
                        ))}
                    </Row>

                    {/* Content Area */}
                    <div className="p-4 bg-light rounded shadow-sm" style={{ minHeight: "250px" }}>
                        <h4 className="fw-bold">{selectedCategory}</h4>
                        <div>{visaData[selectedCategory]}</div>
                    </div>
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


    );
};

export default VisaCategories;
