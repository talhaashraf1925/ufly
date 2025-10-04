import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Nav, Tab, Dropdown, Modal } from "react-bootstrap";
import { FaUsers, FaInfoCircle, FaCamera } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const BusinessProfile = () => {
  // Main page states
  const [pageName, setPageName] = useState("");
  const [bio, setBio] = useState("");
  const [category, setCategory] = useState("");
  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const [coverPic, setCoverPic] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [newAd, setNewAd] = useState("");
  const [ads, setAds] = useState([]);



  // Wizard sidebar state
  const [step, setStep] = useState(1);

  // Contact details (Step 2)
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [hours, setHours] = useState("no_hours");


  // WhatsApp (Step 4)
  const [whatsapp, setWhatsapp] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Add posts & ads
  const addPost = () => {
    if (newPost.trim() || newPostFile) {
      setPosts([...posts, { id: Date.now(), text: newPost, file: newPostFile }]);
      setNewPost("");
      setNewPostFile(null);
    }
  };


  const addAd = () => {
    if (newAd.trim() || newAdFile) {
      setAds([...ads, { id: Date.now(), text: newAd, file: newAdFile }]);
      setNewAd("");
      setNewAdFile(null);
    }
  };

  const primaryColor = "#3D3E82";
  const blackColor = "#212529";


  return (
    <Container fluid className="p-3">
      <Row>
        {/* Sidebar Wizard */}
        {!showProfile && (
          <Col md={4}>
            <Card className="p-3 mb-3" style={{ borderColor: primaryColor }}>
              {/* Step tracker */}
              <p className="text-muted mb-2">Step {step} of 5</p>

              {/* Step 1: Create Page */}
              {step === 1 && (
                <>
                  <h5 className="fw-bold">Create a Page</h5>
                  <p>
                    Enter your Page details below. Once created, you can add more
                    info.
                  </p>
                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>Page name (required)</Form.Label>
                      <Form.Control
                        type="text"
                        value={pageName}
                        onChange={(e) => setPageName(e.target.value)}
                        placeholder="Page name"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Category (required)</Form.Label>
                      <Form.Control
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="Business, Travel, Real Estate..."
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Bio (optional)</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Write something about your business"
                      />
                    </Form.Group>
                  </Form>

                  {/* Create Page button */}
                  <Button
                    style={{
                      backgroundColor: primaryColor,
                      borderColor: primaryColor,
                    }}
                    className="w-100 mt-2"
                    onClick={() => setStep(2)}
                    disabled={!pageName || !category}
                  >
                    Create Page
                  </Button>
                </>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <>
                  <h5 className="fw-bold">Finish setting up your Page</h5>
                  <p>Add more details to help people connect with you.</p>
                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>Website</Form.Label>
                      <Form.Control
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="Website URL"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone number</Form.Label>
                      <Form.Control
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street Address"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>City/Town</Form.Label>
                      <Form.Control
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City or Town"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Zip Code</Form.Label>
                      <Form.Control
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        placeholder="Zip Code"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Hours</Form.Label>
                      <Form.Select
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                      >
                        <option value="no_hours">No hours available</option>
                        <option value="always_open">Always open</option>
                        <option value="custom">Open at selected hours</option>
                      </Form.Select>
                    </Form.Group>
                  </Form>
                </>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <>
                  <h5 className="fw-bold">Customize your Page</h5>
                  <p>Add a profile picture and cover photo so people can easily recognize your business.</p>
                  <Form.Group className="mb-3">
                    <Form.Label>Profile Picture</Form.Label>
                    <Form.Control type="file" />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Cover Photo</Form.Label>
                    <Form.Control type="file" />
                  </Form.Group>
                </>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <>
                  <h5 className="fw-bold">Connect WhatsApp to your Page</h5>
                  <p>Once you connect your WhatsApp account, people can message you directly.</p>
                  <Form.Group controlId="formWhatsapp" className="mb-3">
                    <Form.Label className="fw-semibold">WhatsApp Number</Form.Label>
                    <Form.Control
                      type="tel"
                      placeholder="+92 300 1234567"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                    <Form.Text className="text-muted">
                      We'll send you a code on WhatsApp to confirm.
                    </Form.Text>
                  </Form.Group>
                </>
              )}

              {/* Step 5 */}
              {step === 5 && (
                <>
                  <h5 className="fw-bold">Your Page is Ready!</h5>
                  <p>You’ve successfully set up your page. Start posting updates, ads, and engaging with your followers.</p>
                  <Button
                    style={{
                      backgroundColor: primaryColor,
                      borderColor: primaryColor,
                    }}
                    className="w-100"
                    onClick={() => setShowProfile(true)}
                  >
                    Go to Page
                  </Button>
                </>
              )}

              {/* Navigation */}
              {step > 1 && (
                <div className="d-flex justify-content-between mt-3">
                  <Button
                    variant="secondary"
                    disabled={step === 1}
                    onClick={() => setStep(step - 1)}
                  >
                    Previous
                  </Button>
                  {step < 5 && (
                    <Button
                      style={{
                        backgroundColor: primaryColor,
                        borderColor: primaryColor,
                      }}
                      onClick={() => setStep(step + 1)}
                    >
                      Next
                    </Button>
                  )}
                </div>
              )}
            </Card>
          </Col>
        )}


        {/* Right Section - Page Preview */}
        <Col md={12}>
          {showProfile ? (
            <Card className="mb-3">
              {/* Cover Section */}
              <div style={{ position: "relative" }}>
                {/* Hidden File Inputs */}
                <input
                  type="file"
                  accept="image/*"
                  id="coverUpload"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      const file = e.target.files[0];
                      setCoverPic(URL.createObjectURL(file));
                    }
                  }}
                />
                <input
                  type="file"
                  accept="image/*"
                  id="profileUpload"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      const file = e.target.files[0];
                      setProfilePic(URL.createObjectURL(file));
                    }
                  }}
                />

                {/* Cover Image */}
                <img
                  src={
                    coverPic ||
                    "https://images.unsplash.com/photo-1503264116251-35a269479413?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  }
                  alt="Cover"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                  }}
                />

                {/* Edit Cover Button */}
                <Button
                  variant="light"
                  size="sm"
                  style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",
                    borderRadius: "8px",
                  }}
                  onClick={() => document.getElementById("coverUpload").click()}
                >
                  <FaCamera /> Edit Cover Photo
                </Button>

                {/* Profile Overlay */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "-70px",
                    left: "30px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <img
                      src={
                        profilePic || "https://dummyimage.com/150x150/ccc/fff&text=Profile"
                      }
                      alt="Profile"
                      className="rounded-circle"
                      style={{
                        width: "150px",
                        height: "150px",
                        border: "5px solid #fff",
                      }}
                    />
                    {/* Edit Profile Icon */}
                    <Button
                      variant="light"
                      size="sm"
                      style={{
                        position: "absolute",
                        bottom: "10px",
                        right: "10px",
                        borderRadius: "50%",
                        padding: "6px",
                      }}
                      onClick={() => document.getElementById("profileUpload").click()}
                    >
                      <FaCamera />
                    </Button>
                  </div>
                </div>
              </div>


              {/* Main Content */}
              <Card.Body style={{ marginTop: "100px" }}>
                {/* Header Row */}
                <Row className="align-items-center pb-2 border-bottom mb-3">
                  {/* Left Side */}
                  <Col md={6}>
                    <h4 className="mb-1">{pageName}</h4>
                    <p className="mb-1 text-muted">{bio}</p>
                    <small className="text-muted">
                      {followers} followers · {following} following
                    </small>
                  </Col>

                  {/* Right Side */}
                  <Col
                    md={6}
                    className="d-flex justify-content-end align-items-center gap-2"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="fw-bold text-light"
                    >
                      Professional Dashboard
                    </Button>

                    {/* Settings + Logout Dropdown */}
                    <Dropdown align="end">
                      <Dropdown.Toggle
                        variant="light"
                        size="sm"
                        style={{ borderRadius: "8px" }}
                      >
                        ⚙️ Settings
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item onClick={() => setShowSettings(true)}>
                          Edit Page Details
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => {
                            setShowProfile(false);
                            setPageName("");
                            setBio("");
                            setCategory("");
                            setFollowers(0);
                            setFollowing(0);
                          }}
                        >
                          Logout
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Col>

                  <Row>
                    <Col
                      lg={12}
                      className="d-flex justify-content-end align-items-center gap-2"
                    >
                      <Button
                        variant="outline-light"
                        size="sm"
                        className="text-dark bg-light p-3 fw-bold"
                      >
                        Advertise
                      </Button>
                    </Col>
                  </Row>
                </Row>

                {/* Navigation Tabs */}
                <Tab.Container defaultActiveKey="posts">
                  <Row className="align-items-center mt-2 mb-3">
                    <Col md={10}>
                      <Nav className="mb-3" variant="tabs">
                        <Nav.Item>
                          <Nav.Link eventKey="posts" className="text-muted">
                            Posts
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="about" className="text-muted">
                            About
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="followers" className="text-muted">
                            Followers
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="photos" className="text-muted">
                            Photos
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="videos" className="text-muted">
                            Videos
                          </Nav.Link>
                        </Nav.Item>

                        {/* More Dropdown */}
                        <Dropdown as={Nav.Item}>
                          <Dropdown.Toggle as={Nav.Link} className="text-muted">
                            More
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item eventKey="events">Events</Dropdown.Item>
                            <Dropdown.Item eventKey="community">Community</Dropdown.Item>
                            <Dropdown.Item eventKey="reviews">Reviews</Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </Nav>
                    </Col>

                    {/* Three Dots Menu */}
                    <Col md={2} className="d-flex justify-content-end">
                      <Dropdown align="end">
                        <Dropdown.Toggle
                          variant="light"
                          size="sm"
                          style={{ borderRadius: "50%" }}
                        >
                          ⋮
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>Settings</Dropdown.Item>
                          <Dropdown.Item>Report</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </Col>
                  </Row>

                  {/* Tab Content */}
                  <Tab.Content>
                    {/* Posts Tab */}
                    <Tab.Pane eventKey="posts">
                      <Row>
                        {/* Intro Card */}
                        <Col md={4}>
                          <Card className="mb-3">
                            <Card.Header
                              style={{
                                backgroundColor: primaryColor,
                                color: "#fff",
                              }}
                            >
                              Intro
                            </Card.Header>
                            <Card.Body>
                              <p>
                                <FaUsers className="me-2" /> {followers} followers
                              </p>
                              <p>
                                <FaInfoCircle className="me-2" /> Page · {category}
                              </p>
                            </Card.Body>
                          </Card>
                        </Col>

                        {/* Ads & Posts */}
                        <Col md={8}>
                          {/* Ads Section */}
                          <Card className="mb-3">
                            <Card.Header
                              style={{
                                backgroundColor: primaryColor,
                                color: "#fff",
                              }}
                            >
                              Create an Ad
                            </Card.Header>
                            <Card.Body>
                              <Form.Control
                                type="text"
                                placeholder="Promote your product or service..."
                                value={newAd}
                                onChange={(e) => setNewAd(e.target.value)}
                              />

                              {/* File Upload for Ad */}
                              <div className="mt-2 d-flex gap-2">
                                <Form.Control
                                  type="file"
                                  accept="image/*,video/*"
                                  onChange={(e) => setNewAdFile(e.target.files[0])}
                                />
                              </div>

                              <Button
                                className="mt-2"
                                style={{
                                  backgroundColor: primaryColor,
                                  borderColor: primaryColor,
                                }}
                                onClick={addAd}
                              >
                                Post Ad
                              </Button>
                              <hr />
                              {ads.map((ad) => (
                                <Card key={ad.id} className="mb-2">
                                  <Card.Body style={{ backgroundColor: "#f0f0f0" }}>
                                    <p>{ad.text}</p>
                                    {ad.file && ad.file.type.startsWith("image/") && (
                                      <img
                                        src={URL.createObjectURL(ad.file)}
                                        alt="Ad Media"
                                        style={{ width: "100%", borderRadius: "8px" }}
                                      />
                                    )}
                                    {ad.file && ad.file.type.startsWith("video/") && (
                                      <video
                                        controls
                                        style={{ width: "100%", borderRadius: "8px" }}
                                      >
                                        <source src={URL.createObjectURL(ad.file)} />
                                      </video>
                                    )}
                                  </Card.Body>
                                </Card>
                              ))}
                            </Card.Body>
                          </Card>

                          {/* Posts Section */}
                          <Card className="mb-3">
                            <Card.Header
                              style={{
                                backgroundColor: primaryColor,
                                color: "#fff",
                              }}
                            >
                              Posts
                              <Button variant="light" size="sm" className="float-end">
                                Filters
                              </Button>
                            </Card.Header>
                            <Card.Body>
                              <Form.Control
                                type="text"
                                placeholder="Share your updates..."
                                value={newPost}
                                onChange={(e) => setNewPost(e.target.value)}
                              />

                              {/* File Upload for Post */}
                              <div className="mt-2 d-flex gap-2">
                                <Form.Control
                                  type="file"
                                  accept="image/*,video/*"
                                  onChange={(e) => setNewPostFile(e.target.files[0])}
                                />
                              </div>

                              <Button
                                className="mt-2"
                                style={{
                                  backgroundColor: primaryColor,
                                  borderColor: primaryColor,
                                }}
                                onClick={addPost}
                              >
                                Post
                              </Button>
                              <hr />
                              {posts.map((post) => (
                                <Card key={post.id} className="mb-2">
                                  <Card.Body>
                                    <p>{post.text}</p>
                                    {post.file && post.file.type.startsWith("image/") && (
                                      <img
                                        src={URL.createObjectURL(post.file)}
                                        alt="Post Media"
                                        style={{ width: "100%", borderRadius: "8px" }}
                                      />
                                    )}
                                    {post.file && post.file.type.startsWith("video/") && (
                                      <video
                                        controls
                                        style={{ width: "100%", borderRadius: "8px" }}
                                      >
                                        <source src={URL.createObjectURL(post.file)} />
                                      </video>
                                    )}
                                  </Card.Body>
                                </Card>
                              ))}
                            </Card.Body>
                          </Card>
                        </Col>
                      </Row>
                    </Tab.Pane>

                    {/* About Tab */}
                    <Tab.Pane eventKey="about">
                      <Card>
                        <Card.Body>
                          <h5>About {pageName}</h5>
                          <p>{bio}</p>
                          <p>
                            Category: <strong>{category}</strong>
                          </p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* Followers Tab */}
                    <Tab.Pane eventKey="followers">
                      <Card>
                        <Card.Body>
                          <h5>Followers</h5>
                          <p>{followers} people follow this page.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* Photos Tab */}
                    <Tab.Pane eventKey="photos">
                      <Card>
                        <Card.Body>
                          <h5>Photos</h5>
                          <p>No photos uploaded yet.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* Videos Tab */}
                    <Tab.Pane eventKey="videos">
                      <Card>
                        <Card.Body>
                          <h5>Videos</h5>
                          <p>No videos uploaded yet.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* More Tab Extra Pages */}
                    <Tab.Pane eventKey="events">
                      <Card>
                        <Card.Body>
                          <h5>Events</h5>
                          <p>No events yet.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    <Tab.Pane eventKey="community">
                      <Card>
                        <Card.Body>
                          <h5>Community</h5>
                          <p>No community posts yet.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    <Tab.Pane eventKey="reviews">
                      <Card>
                        <Card.Body>
                          <h5>Reviews</h5>
                          <p>No reviews yet.</p>
                        </Card.Body>
                      </Card>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </Card.Body>

            </Card>
          ) : (
            <Card className="mb-3">
              <Card.Body>
                <h5 className="text-muted">
                  Fill out the steps and click <strong>Go to Page</strong> to see your business profile here.
                </h5>
              </Card.Body>
            </Card>
          )}
          {/* Settings Modal */}
          <Modal show={showSettings} onHide={() => setShowSettings(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Edit Page Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Page Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={pageName}
                    onChange={(e) => setPageName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Bio</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowSettings(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setShowSettings(false)}>
                Save Changes
              </Button>
            </Modal.Footer>
          </Modal>
        </Col>

      </Row>
    </Container>
  );
};

export default BusinessProfile;
