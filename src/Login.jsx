import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Spinner, InputGroup } from "react-bootstrap";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { setToken } from "./Auth"; // ✅ auth helper to store token

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://bostangroupinc.com/api/login",
        { email, password }
      );

      console.log("Login API Response:", response.data); // Debug

      // ✅ Fix: token is inside response.data.data
      const token = response.data.data?.token;

      if (response.data.success && token) {
        // Save token in localStorage via auth helper
        setToken(token);

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        setError(response.data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.log("Login Error:", err.response?.data);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="vh-100 d-flex align-items-center"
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
          {/* Left Side - Illustration */}
          <Col md={6} className="text-center mb-4 mb-md-0">
            <h5 className="fw-bold"
              style={{
                color: "#fff",
                letterSpacing: "1px",
                lineHeight: "1.3",
              }}
            >
              Discover Your Next Adventure</h5>
            <p
              className="lead me-5"
              style={{
                color: "#E8E9FF",
                fontSize: "1.1rem",
              }}>
             Explore thousands of travel destinations, compare packages, and save your favorite trips for future journeys.
            </p>
          </Col>

          {/* Right Side - Login Card */}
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
              <h5 className="fw-semibold mb-4 text-center"  style={{ fontSize: "1.6rem" }}
              >Login</h5>

              {/* Social Buttons */}
              <div className="flex-fill d-flex align-items-center justify-content-center rounded-3 gap-2"
               style={{
                    background: "transparent",
                    color: "#fff",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}
                >
                <Button
                  variant=""
                  className="flex-fill d-flex border align-items-center justify-content-center text-light"
                >
                  <FaGoogle  className="text-light"/> Continue with Google
                </Button>
                <Button
                  variant=""
                  className="flex-fill d-flex border align-items-center justify-content-center text-light"
                >
                  <FaFacebook className="me-2 text-light" /> Continue with Facebook
                </Button>
              </div>

              <div className="text-center text-light mt-3">or</div>

              {/* Login Form */}
              <Form onSubmit={handleSubmit}>
                {error && <Alert variant="danger">{error}</Alert>}

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="abc@xyz.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label>Password</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <InputGroup.Text
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ cursor: "pointer" }}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Form.Check type="checkbox" label="Remember me" />
                  <a href="#" className="text-decoration-none small text-dark">
                    Forgot Password?
                  </a>
                </div>

                <Button
                  type="submit"
                  className="w-100 mb-3 fw-semibold"
                  style={{ backgroundColor: "#3D3E82", borderColor: "#3D3E82" }}
                  disabled={loading}
                >
                  {loading ? <Spinner animation="border" size="sm" /> : "Login"}
                </Button>
              </Form>

              <div className="text-center">
                <span className="text-muted">Don’t have an account?</span>{" "}
                <Link
                  to="/register"
                  className="fw-semibold"
                  style={{ color: "black" }}
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;
