import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Spinner, InputGroup } from "react-bootstrap";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    city: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);



  const fields = [
    { label: "Full Name", name: "fullName", type: "text", placeholder: "Enter your full name" },
    { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email" },
    { label: "Phone Number", name: "mobileNumber", type: "text", placeholder: "03XXXXXXXXX" },
    { label: "City", name: "city", type: "text", placeholder: "Enter your city" },
  ];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
  };

  // Frontend validation
  const validateForm = () => {
    const validationErrors = {};
    if (!formData.fullName) validationErrors.fullName = "Full Name is required";
    if (!formData.email) validationErrors.email = "Email is required";
    if (!formData.mobileNumber) validationErrors.mobileNumber = "Phone Number is required";
    if (!formData.city) validationErrors.city = "City is required";
    if (!formData.password) validationErrors.password = "Password is required";
    if (!formData.role) validationErrors.role = "Role is required";
    return validationErrors;
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccess("");
    setApiError("");

    try {
      const response = await axios.post(
        "https://bostangroupinc.com/api/register",
        formData
      );

      if (response.data?.success) {
        setSuccess(response.data.message || "Successfully registered! Redirecting to login...");
        // Redirect user to Login page after 2s
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setApiError(response.data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      // Handle 409 Conflict (email already exists) and other backend errors
      if (error.response?.status === 409) {
        setApiError(error.response.data.message || "Email already exists.");
      } else if (error.response?.data?.errors) {
        const backendErrors = {};
        for (let key in error.response.data.errors) {
          backendErrors[key] = error.response.data.errors[key][0];
        }
        setErrors(backendErrors);
      } else if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-5 d-flex align-items-center"
      style={{
        backgroundImage: "linear-gradient(rgba(61,62,130,0.6), rgba(197,203,249,0.3)), url('/images/login.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <Container>
        <Row className="justify-content-center align-items-center">
          {/* Left Side - Text Overlay */}
          <Col
            md={6}
            className="mb-4 mb-md-0 d-flex flex-column justify-content-center"
          >
            <h5
              className="fw-bold display-5 mb-3 me-5"
              style={{
                color: "#fff",
                letterSpacing: "1px",
                lineHeight: "1.3",
              }}
            >
              Discover Your Next Adventure
            </h5>
            <p
              className="lead me-5"
              style={{
                color: "#E8E9FF",
                fontSize: "1.1rem",
              }}
            >
              Explore thousands of travel destinations, compare packages, and save your favorite trips for future journeys.
            </p>
          </Col>

          {/* Right Side - Register Form */}
          <Col md={5}>
            <div
              className="p-5 rounded-4 shadow-lg"
              style={{
                background: "linear-gradient(180deg, #3D3E82 0%, #C5CBF9 100%)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              <h5 className="fw-semibold mb-4 text-center" style={{ fontSize: "1.6rem" }}>
                Register
              </h5>

              {/* Social Buttons */}
              <div className="d-flex gap-2 mb-3">
                <Button
                  className="flex-fill d-flex align-items-center justify-content-center rounded-3"
                  style={{
                    border: "1px solid rgba(255,255,255,0.5)",
                    background: "transparent",
                    color: "#fff",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}
                >
                  <FaGoogle className="me-2" /> Google
                </Button>
                <Button
                  className="flex-fill d-flex align-items-center justify-content-center rounded-3"
                  style={{
                    border: "1px solid rgba(255,255,255,0.5)",
                    background: "transparent",
                    color: "#fff",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}
                >
                  <FaFacebook className="me-2" /> Facebook
                </Button>
              </div>

              <div className="text-center text-white-50 mb-3">or</div>

              {/* Success & API Error Messages */}
              {success && <Alert variant="success">{success}</Alert>}
              {apiError && <Alert variant="danger">{apiError}</Alert>}

              {/* Register Form */}
              <Form onSubmit={handleSubmit}>
                {fields.map((field) => (
                  <Form.Group
                    key={field.name}
                    className="mb-3"
                    controlId={`register${field.name}`}
                  >
                    <Form.Label className="fw-semibold">{field.label}</Form.Label>
                    <Form.Control
                      type={field.type}
                      placeholder={field.placeholder}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      isInvalid={!!errors[field.name]}
                      className="rounded-3"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.3)",
                        color: "#fff",
                        transition: "all 0.3s",
                      }}
                      onFocus={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                      onBlur={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors[field.name]}
                    </Form.Control.Feedback>
                  </Form.Group>
                ))}

                {/* Password field with eye toggle */}
                <Form.Group className="mb-3" controlId="registerPassword">
                  <Form.Label className="fw-semibold">Password</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      isInvalid={!!errors.password}
                      className="rounded-start-3"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.3)",
                        color: "#fff",
                        transition: "all 0.3s",
                      }}
                      onFocus={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                      onBlur={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                    />
                    <InputGroup.Text
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        cursor: "pointer",
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.3)",
                        color: "#fff",
                        transition: "all 0.3s",
                      }}
                      className="rounded-end-3"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>

                {/* Role Dropdown */}
                <Form.Group className="mb-3" controlId="registerRole">
                  <Form.Label className="fw-semibold">Register As</Form.Label>
                  <Form.Select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    isInvalid={!!errors.role}
                    className="rounded-3"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      color: "#fff",
                      transition: "all 0.3s",
                    }}
                    onFocus={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                    onBlur={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                  >
                    <option value="" className="text-dark">Select Role</option>
                    <option value="Buyer" className="text-dark">User</option>
                    <option value="Seller" className="text-dark">Company</option>
                    <option value="Agent" className="text-dark">Consultant</option>
                    <option value="Developer" className="text-dark">Travel Agent</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.role}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 fw-semibold rounded-3 mt-2"
                  disabled={loading}
                  style={{
                    backgroundColor: "#3D3E82",
                    color: "#fff",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={e => e.currentTarget.style.background = "#2B2C66"}
                  onMouseOut={e => e.currentTarget.style.background = "#3D3E82"}
                >
                  {loading ? <Spinner animation="border" size="sm" /> : "Register"}
                </Button>
              </Form>

              <div className="text-center mt-3">
                <span className="text-white-50">Already have an account?</span>{" "}
                <Link to="/login" className="fw-semibold text-white">
                  Login
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>



  );
};

export default Register;
