import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import "./register.css";
import { useState } from "react";

export const Register = () => {
const [name,setname]=useState("")
const[phone,setphone]=useState("")
const[email,setemail]=useState("")
const[course,setcourse]=useState("")
const[gender,setgender]=useState("")
const[password,setpassword]=useState("")
const[confirm,setconfirm]=useState("")

// post 

const post=async(e)=>{
    e.preventDefault()
    // check all fields are filled
    if(!name||!phone|| !email|| !course|| !gender|| !password|| !confirm){
        return alert("Please fill all fields ")
    }
    // confirm password check
    if(password!==confirm){
        return alert("password does not match ");
    }
// password length 

if(password.length<8){
    return alert("password must be atleast 8 characters")
}
    const result=await fetch("https://student-enquiry.onrender.com/api/register",{method:"post",
        body:JSON.stringify({name,phone,email,course,gender,password,confirm}),
        headers:{"content-type":"application/json"}
    })

if(result.ok){
    const res = await result.json()
    if(res.statuscode==1){
        alert(res.msg)
    }
    else{
        alert(res.msg)
    }
}
}


  return (
    <div className="register-page">
      <div className="register-card">
        {/* Left Side: Classic Welcome Panel */}
        <div className="register-left">
          <div className="reg-brand-badge">
            <GraduationCap size={26} strokeWidth={1.7} />
          </div>

          <p className="reg-eyebrow">Student Enquiry Portal</p>
          <h1 className="reg-title">Begin Your Academic Journey</h1>
          <p className="reg-subtitle">
            Create your account in a few simple steps to submit enquiries,
            explore courses, and connect with our campus counselors.
          </p>

          <ul className="reg-highlights">
            <li>
              <CheckCircle2 size={17} className="highlight-icon" />
              <span>Submit &amp; track course enquiries easily</span>
            </li>
            <li>
              <CheckCircle2 size={17} className="highlight-icon" />
              <span>Schedule 1-on-1 counseling sessions</span>
            </li>
            <li>
              <CheckCircle2 size={17} className="highlight-icon" />
              <span>Receive timely admission updates</span>
            </li>
          </ul>

          <div className="reg-note">
            Already registered?{" "}
            <Link to="/" className="reg-left-link">
              Sign in here
            </Link>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="register-right">
          <div className="reg-header">
            <h2>Create Account</h2>
            <p>Fill in your basic details to get started.</p>
          </div>

          <form className="reg-form">
            {/* Account Type Selector (Pure HTML Radio - No useState needed) */}
            <div className="reg-group">
              <span className="reg-label">Register as</span>
              <div className="reg-role-options">
                <input
                  type="radio"
                  name="regRole"
                  id="reg-student"
                  value="student"
                  defaultChecked
                />
                <label htmlFor="reg-student">Student</label>

                <input
                  type="radio"
                  name="regRole"
                  id="reg-counselor"
                  value="counselor"
                />
                <label htmlFor="reg-counselor">Counselor</label>

                <input
                  type="radio"
                  name="regRole"
                  id="reg-admin"
                  value="admin"
                />
                <label htmlFor="reg-admin">Admin</label>
              </div>
            </div>

            {/* Full Name & Phone Number Row */}
            <div className="reg-row">
              <div className="reg-group">
                <label htmlFor="fullname" className="reg-label">
                  Full Name
                </label>
                <div className="reg-input-box">
                  <User size={16} className="reg-input-icon" />
                  <input
                    type="text"
                    value={name}
                    id="fullname"
                    placeholder="type your name"
                    onChange={(e)=>setname(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="reg-group">
                <label htmlFor="phone" className="reg-label">
                  Phone Number
                </label>
                <div className="reg-input-box">
                  <Phone size={16} className="reg-input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    placeholder="Type your number"
                    onChange={(e)=>setphone(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div className="reg-group">
              <label htmlFor="reg-email" className="reg-label">
                Email Address
              </label>
              <div className="reg-input-box">
                <Mail size={16} className="reg-input-icon" />
                <input
                  type="email"
                  id="reg-email"
                  value={email}
                  placeholder="type your email"
                  onChange={(e)=>setemail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Course Interest, Date of Birth & Gender Row */}
            <div className="reg-row">
              <div className="reg-group">
                <label htmlFor="course" className="reg-label">
                  Course Interest
                </label>
                <select id="course" className="reg-select"  value={course} onChange={(e)=>setcourse(e.target.value)}>
                  <option value="" disabled>
                    Select a program
                  </option>
                  <option value="cs">Computer Science</option>
                  <option value="business">Business &amp; Management</option>
                  <option value="engineering">Engineering</option>
                  <option value="design">Arts &amp; Design</option>
                  <option value="commerce">Commerce &amp; Finance</option>
                </select>
              </div>

              <div className="reg-group">
                <label htmlFor="gender" className="reg-label">
                  Gender
                </label>
                <select id="gender" className="reg-select"  value={gender} onChange={(e)=>setgender(e.target.value)}>
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer-not">Prefer not to say</option>
                </select>
              </div>
            </div>

            {/* Password & Confirm Password Row */}
            <div className="reg-row">
              <div className="reg-group">
                <label htmlFor="reg-password" className="reg-label">
                  Password
                </label>
                <div className="reg-input-box">
                  <Lock size={16} className="reg-input-icon" />
                  <input
                    type="password"
                    id="reg-password"
                    placeholder="Create password"
                    value={password}
                    onChange={(e)=>setpassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="reg-group">
                <label htmlFor="confirm-password" className="reg-label">
                  Confirm Password
                </label>
                <div className="reg-input-box">
                  <Lock size={16} className="reg-input-icon" />
                  <input
                    type="password"
                    id="confirm-password"
                    placeholder="Repeat password"
                    value={confirm}
                    onChange={(e)=>setconfirm(e.target.value )}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Terms & Updates Checkboxes */}
            <div className="reg-checks">
              <label className="reg-check-label" htmlFor="terms">
                <input type="checkbox" id="terms" required />
                <span>
                  I agree to the{" "}
                  <a href="#terms" className="reg-inline-link">
                    Terms &amp; Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#privacy" className="reg-inline-link">
                    Privacy Policy
                  </a>
                </span>
              </label>

              <label className="reg-check-label" htmlFor="updates">
                <input type="checkbox" id="updates" />
                <span>Send me course updates and admission reminders</span>
              </label>
            </div>

            {/* Submit Button */}
            <button type="submit" className="reg-submit-btn" onClick={post}>
              <span>Create Account</span>
              <ArrowRight size={17} />
            </button>
          </form>

          {/* Divider */}
          <div className="reg-divider">
            <span>or sign up with</span>
          </div>

          {/* Social Options */}
          <div className="reg-social-buttons">
            <button type="button" className="reg-social-btn">
              Google Account
            </button>
            <button type="button" className="reg-social-btn">
              Campus SSO
            </button>
          </div>

          {/* Bottom Sign In Link */}
          <p className="reg-footer-text">
            Already have an account?{" "}
            <Link to="/" className="reg-signin-link">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
