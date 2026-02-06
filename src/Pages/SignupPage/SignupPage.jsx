import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo34 from "../../assets/logo34.png";
import axios from '../../api/axios';
import "./SignupPage.css";

const Signup = () => {

  const registerUser = async (formData) => {
    try {
      const response = await axios.post('/auth/register', formData);
      console.log('User registered:', response.data.data);
  
      // Store token in localStorage
      localStorage.setItem('token', response.data.data.token);
  
      setSuccess('Registration successful!');
      setError('');

      setTimeout(() => {
        navigate("/login");
    }, 5000);// Navigate after storing the token
      return response.data.data;
    } catch (error) {
      console.error('Error:', error.response?.data?.error || error.message);
      setError('Registration Failed!');
      setSuccess('');
    }
  };
  
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
      firstname: '',
      lastname: '',
      email: '',
      password: '',
    });

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
      const cleanedData = {
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
        password: formData.password,
    };
      e.preventDefault();
      registerUser(cleanedData);
    };

  // signup response
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Animation for signup form
  const [formText, setFormText] = useState("");
  const [formIndex, setFormIndex] = useState(0);
  const formQuote = "Join our community of agricultural innovators and transform the way we grow tomorrow.";
  
  // Animation for right side
  const [animatedText, setAnimatedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  const animatedQuotes = [
    "Ready to grow with us?",
    "Smart farming starts with smart people. Be part of the agricultural revolution.",
    "From seed to success, our technology empowers farmers to achieve more with less."
  ];
  
  
  useEffect(() => {
    if (formIndex < formQuote.length) {
      const timeout = setTimeout(() => {
        setFormText(prevText => prevText + formQuote[formIndex]);
        setFormIndex(prevIndex => prevIndex + 1);
      }, 25);
      
      return () => clearTimeout(timeout);
    } else {
      const resetTimeout = setTimeout(() => {
        setFormText("");
        setFormIndex(0);
      }, 10000); // Wait 10 seconds before restarting
      
      return () => clearTimeout(resetTimeout);
    }
  }, [formIndex]);
  
  // Right side animation effect
  useEffect(() => {
    const currentQuote = animatedQuotes[quoteIndex];
    
    if (isTyping && textIndex < currentQuote.length) {
      const timeout = setTimeout(() => {
        setAnimatedText(prevText => prevText + currentQuote[textIndex]);
        setTextIndex(prevIndex => prevIndex + 1);
      }, 35); 
      
      return () => clearTimeout(timeout);
    } else if (isTyping) {
      const pauseTimeout = setTimeout(() => {
        setIsTyping(false);
      }, 2000);
      
      return () => clearTimeout(pauseTimeout);
    } else if (!isTyping && animatedText.length > 0) {
      
      const deleteTimeout = setTimeout(() => {
        setAnimatedText(prevText => prevText.slice(0, -1));
      }, 30);
      
      return () => clearTimeout(deleteTimeout);
    } else {
    
      const nextQuoteTimeout = setTimeout(() => {
        setQuoteIndex((prevQuoteIndex) => (prevQuoteIndex + 1) % animatedQuotes.length);
        setTextIndex(0);
        setIsTyping(true);
      }, 500);
      
      return () => clearTimeout(nextQuoteTimeout);
    }
  }, [textIndex, quoteIndex, animatedText, isTyping]);
  
  return (
    <div className="signup-container">
      <div className="signup-section">
        <div className="company-header">
          <img src={logo34} alt="Company Logo" className="company-logo" />
          <h2>AgricSmart</h2>
        </div>
        <div className="typing-animation">
          <p>{formText}</p>
        </div>
        <button className="google-signup">
          <img src="src/assets/google.png" alt="Google logo" />
          Sign up with Google
        </button>
        
        <div className="or-divider">
          <span>OR</span>
        </div>
        <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>} 
        {success&& <div className="success-message">{success}</div>}
          <div className="name-fields">
            <div className="field-group">
              <label></label>
              <input type="text" placeholder="First Name" name="firstname" value={formData.firstname} onChange={handleChange}/>
            </div>
            <div className="field-group">
              <label></label>
              <input type="text" placeholder="Last Name" name="lastname" value={formData.lastname}  onChange={handleChange}/>
            </div>
          </div>

          <label></label>
          <input type="email" placeholder="Email Address" name="email" value={formData.email}  onChange={handleChange}/>

          <label></label>
          <input type="password" placeholder="Create Password" name="password" value={formData.password} onChange={handleChange}/>
        
          <label></label>
          <input type="password" placeholder="Confirm Password" onChange={handleChange}/>

          <button type="submit" className="sign-up-btn">Create Account</button>
          <p className="login-link">Already have an account? <Link to="/login"><span className="login-text">Sign In</span></Link></p>
        </form> 
      </div>
      <div className="animated-text-container">
        <div className="animated-text-box">
          <p>{animatedText}<span className="cursor-blink">|</span></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;