import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, GraduationCap, ArrowRight, ShieldCheck } from "lucide-react";
import "./login.css";
import { useContext, useState } from "react";
import { Logincontext } from "./logincontext";

export const Login = () => {
const[email,setemail]=useState("")
const[password,setpassword]=useState("")

const[usertype,setusertype,loggedin,setloggedin,userid,setuserid]=useContext(Logincontext)

const navigate=useNavigate()

const login=async(e)=>{
e.preventDefault()
const logindata= await fetch("https://student-enquiry.onrender.com/api/login",{method:"post",
  body:JSON.stringify({email,password}),
  headers:{"content-type":"application/json"}
})
if(logindata.ok){
  const log=await logindata.json()
  if(log.statuscode==2){
    alert(log.msg)
    
    const useridd=log.id
    const userrole=log.role
    setusertype(userrole)
    setloggedin(true)
    setuserid(useridd)
    localStorage.setItem("user",JSON.stringify({userrole,useridd}))
    navigate("/enquiry")
  }
  else if(log.statuscode==1){
    alert(log.msg)
   
    setusertype("Admin")
    setloggedin(true)
     navigate("/admin")
  }
  else if(log.statuscode==3){
    alert(log.msg)
    setloggedin(false)
  }
  else{
    alert(log.msg)
    setloggedin(false)
    navigate("/register")
  }

}
}

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Left Side: Classic Welcome Panel */}
        <div className="login-left">
          <div className="brand-badge">
            <GraduationCap size={26} strokeWidth={1.6} />
          </div>

          <p className="brand-eyebrow">Admissions &amp; Student Services</p>
          <h1 className="brand-title">Student Enquiry Portal</h1>
          <p className="brand-subtitle">
            A calm, reliable space to follow up on course enquiries, counselling
            sessions, and application updates.
          </p>

          <div className="classic-quote">
            <p>
              &ldquo;Education is the most thoughtful investment in tomorrow.&rdquo;
            </p>
            <span>Academic Guidance Office</span>
          </div>

          <div className="trust-note">
            <ShieldCheck size={16} strokeWidth={1.8} />
            <span>Verified Campus Portal &bull; Safe &amp; Private</span>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="login-right">
          <div className="form-header">
            <h2>Welcome Back</h2>
            <p>Please enter your details to sign in to your account.</p>
          </div>

          <form className="login-form" onSubmit={login}>
            {/* Role Selector (Pure HTML Radio Buttons - No useState needed) */}
            <div className="role-group">
              <span className="field-label">Sign in as</span>
              <div className="role-options">
                <input
                  type="radio"
                  name="role"
                  id="role-student"
                  value="student"
                  defaultChecked
                />
                <label htmlFor="role-student">Student</label>

                <input
                  type="radio"
                  name="role"
                  id="role-counselor"
                  value="counselor"
                />
                <label htmlFor="role-counselor">Counselor</label>

                <input
                  type="radio"
                  name="role"
                  id="role-admin"
                  value="admin"
                />
                <label htmlFor="role-admin">Admin</label>
              </div>
            </div>

            {/* Email / Student ID Field */}
            <div className="form-group">
              <label htmlFor="email" className="field-label">
                Email or Student ID
              </label>
              <div className="input-box">
                <Mail size={17} className="input-icon" />
                <input
                  type="email"
                  id="email"
                  placeholder="type your email"
                  value={email}
                  onChange={(e)=>setemail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <div className="input-box">
                <Lock size={17} className="input-icon" />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e)=>setpassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="form-options">
              <label className="remember-label" htmlFor="remember">
                <input type="checkbox" id="remember" />
                <span>Remember me</span>
              </label>

              <a href="#forgot-password" className="forgot-link">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button type="submit" className="login-btn" >
              <span>Sign In</span>
              <ArrowRight size={17} />
            </button>
          </form>

          {/* Divider */}
          <div className="divider">
            <span>or continue with</span>
          </div>

          {/* Alternative / Social Login Options */}
          <div className="social-buttons">
            <button type="button" className="social-btn">
              Google Account
            </button>
            <button type="button" className="social-btn">
              Campus SSO
            </button>
          </div>

          {/* Register Link & Help Footer */}
          <div className="form-footer">
            <p className="register-text">
              New student?{" "}
              <Link to="/register" className="register-link">
                Create an account
              </Link>
            </p>
            <div className="support-links">
              <a href="#help">Help Center</a>
              <span>&middot;</span>
              <a href="#privacy">Privacy</a>
              <span>&middot;</span>
              <a href="#terms">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
