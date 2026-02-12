import { useState } from "react";
import "./Registration.css";
import { Link } from "react-router-dom";

const countryOptions = [
  { code: "+91", country: "India", maxLength: 10 },
  { code: "+1", country: "USA", maxLength: 10 },
  { code: "+44", country: "UK", maxLength: 11 },
  { code: "+61", country: "Australia", maxLength: 9 },
  { code: "+81", country: "Japan", maxLength: 10 },
];

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Others", value: "others" },
];

function Registration() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    countryCode: "+91",
    mobile: "",
    gender: "",
    dob: "",
    terms: false,
  });

  const [maxDigits, setMaxDigits] = useState(10);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleCountryChange = (e) => {
    const selected = countryOptions.find((c) => c.code === e.target.value);

    setFormData({
      ...formData,
      countryCode: e.target.value,
      mobile: "",
    });

    setMaxDigits(selected.maxLength);

    if (errors.mobile) {
      setErrors({ ...errors, mobile: "" });
    }
  };

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= maxDigits) {
      setFormData({ ...formData, mobile: value });

      if (errors.mobile) {
        setErrors({ ...errors, mobile: "" });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Frontend validation (UNCHANGED)
    const newErrors = {};
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.mobile) newErrors.mobile = "Mobile number is required";
    if (!formData.gender) newErrors.gender = "Select your gender";
    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (!formData.terms) newErrors.terms = "You must accept terms";
    if (formData.mobile && formData.mobile.length !== maxDigits) {
      newErrors.mobile = `Mobile must be ${maxDigits} digits`;
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // ✅ Backend payload (EXACT MATCH)
    const payload = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      mobile_number: formData.mobile,
      bio: "Hi I am new here",
      is_private: false,
      dob: formData.dob,
    };

    try {
      const response = await fetch(
        "http://localhost:3000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful 🎉");

    } catch (error) {
      console.error(error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit}>
        <h2>Registration Page</h2>

        <div className="form-group">
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={errors.username ? "input-error" : ""}
          />
          {errors.username && <span className="error-text">{errors.username}</span>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "input-error" : ""}
          />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label>MblNo</label>
          <div className="mobile-container">
            <select value={formData.countryCode} onChange={handleCountryChange}>
              {countryOptions.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            <input
              value={formData.mobile}
              onChange={handleMobileChange}
              className={errors.mobile ? "input-error" : ""}
            />
          </div>
          {errors.mobile && <span className="error-text">{errors.mobile}</span>}
        </div>

        <div className="form-group">
          <label>DOB</label>
          <input
            type="date"
            name="dob"
            onChange={handleChange}
            className={errors.dob ? "input-error" : ""}
          />
          {errors.dob && <span className="error-text">{errors.dob}</span>}
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="gender-group">
            {genderOptions.map(({ label, value }) => (
              <label key={value}>
                <input type="radio" name="gender" value={value} onChange={handleChange} />
                {label}
              </label>
            ))}
          </div>
          {errors.gender && <span className="error-text">{errors.gender}</span>}
        </div>

        <div className="terms">
          <label>
            <input type="checkbox" name="terms" onChange={handleChange} /> Accept Terms
          </label>
          {errors.terms && <span className="error-text">{errors.terms}</span>}
        </div>

        <button type="submit" className="register-btn">Register</button>

        <div className="login-link">
          Already registered? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Registration;
