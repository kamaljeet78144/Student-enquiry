import { Link } from "react-router-dom";
import {
  GraduationCap,
  User,
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  HelpCircle,
} from "lucide-react";
import "./enquiry.css";
import { useContext, useState } from "react";
import { Logincontext } from "./logincontext";

export const Enquiry = () => {
    const[name,setname]=useState("")
    const[email,setemail]=useState("")
    const[phone,setphone]=useState("")
    const[city,setcity]=useState("")
    const[course,setcourse]=useState("")
    const[topic,settopic]=useState("")
    const[mode,setmode]=useState("")
    const[message,setmessage]=useState("")

    const[usertype,setusertype,loggedin,setloggedin,userid,setuserid]=useContext(Logincontext)

// post enquiry method 

    const enquiry=async(e)=>{
        e.preventDefault()
        const response=await fetch("https://student-enquiry.onrender.com/api/enquiry",{method:"post",
            body:JSON.stringify({name,email,phone,city,course,topic,mode,message,userid}),
            headers:{"content-type":"application/json"}
        })
        if(response.ok){
            const res=await response.json()
            if(res.statuscode==1){
                alert(res.msg)
            }
            else{
                alert(res.msg)
            }
        }
    }


  return (
    <div className="enquiry-page">
      {/* Top Classic Header Bar */}
      <header className="enq-topbar">
        <div className="enq-brand">
          <div className="enq-brand-icon">
            <GraduationCap size={22} strokeWidth={1.7} />
          </div>
          <div>
            <span className="enq-brand-name">Student Enquiry Portal</span>
            <span className="enq-brand-tag">Admissions &amp; Guidance Desk</span>
          </div>
        </div>

        <nav className="enq-nav">
          <Link to="/" className="enq-nav-link">
            Login
          </Link>
          <Link to="/register" className="enq-nav-link enq-nav-btn">
            Register
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="enq-container">
        <div className="enq-card">
          {/* Form Heading */}
          <div className="enq-header">
            <p className="enq-eyebrow">Academic Support</p>
            <h1>Student Enquiry Form</h1>
            <p className="enq-subtitle">
              Have a question about courses, fees, or admissions? Fill out this
              simple form and our counseling team will get back to you.
            </p>
          </div>

          <form className="enq-form" onSubmit={enquiry}>
            {/* Row 1: Full Name & Email */}
            <div className="enq-row">
              <div className="enq-group">
                <label htmlFor="enq-name" className="enq-label">
                  Full Name
                </label>
                <div className="enq-input-box">
                  <User size={16} className="enq-input-icon" />
                  <input
                    type="text"
                    id="enq-name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e)=>setname(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="enq-group">
                <label htmlFor="enq-email" className="enq-label">
                  Email Address
                </label>
                <div className="enq-input-box">
                  <Mail size={16} className="enq-input-icon" />
                  <input
                    type="email"
                    id="enq-email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e)=>setemail(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Phone & City */}
            <div className="enq-row">
              <div className="enq-group">
                <label htmlFor="enq-phone" className="enq-label">
                  Phone Number
                </label>
                <div className="enq-input-box">
                  <Phone size={16} className="enq-input-icon" />
                  <input
                    type="tel"
                    id="enq-phone"
                    placeholder="Type your phone number"
                    value={phone}
                    onChange={(e)=>setphone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="enq-group">
                <label htmlFor="enq-city" className="enq-label">
                  City / Location
                </label>
                <div className="enq-input-box">
                  <MapPin size={16} className="enq-input-icon" />
                  <input
                    type="text"
                    id="enq-city"
                    placeholder="Your city"
                    value={city}
                    onChange={(e)=>setcity(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Course & Enquiry Topic */}
            <div className="enq-row">
              <div className="enq-group">
                <label htmlFor="enq-course" className="enq-label">
                  Course Interested In
                </label>
                <select id="enq-course" className="enq-select" value={course} onChange={(e)=>setcourse(e.target.value)}>
                  <option value="" disabled>
                    Select a course
                  </option>
                  <option value="cs">Computer Science</option>
                  <option value="business">Business &amp; Management</option>
                  <option value="engineering">Engineering</option>
                  <option value="design">Arts &amp; Design</option>
                  <option value="commerce">Commerce &amp; Finance</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="enq-group">
                <label htmlFor="enq-topic" className="enq-label">
                  Enquiry Topic
                </label>
                <select id="enq-topic" className="enq-select" value={topic} onChange={(e)=>settopic(e.target.value)}>
                  <option value="" disabled>
                    Select a topic
                  </option>
                  <option value="admission">Admission Process</option>
                  <option value="fees">Fee Structure &amp; Scholarships</option>
                  <option value="syllabus">Course Syllabus</option>
                  <option value="campus">Campus &amp; Hostel Facilities</option>
                  <option value="counseling">Book a Counseling Session</option>
                </select>
              </div>
            </div>

            {/* Preferred Contact Mode (Pure HTML Radio - No useState needed) */}
            <div className="enq-group">
              <span className="enq-label">Preferred Mode of Contact</span>
              <div className="enq-mode-options">
                <input
                  type="radio"
                  name="contactMode"
                  id="mode-phone"
                value="phone"
                onChange={(e)=>setmode(e.target.value)}
                checked={mode=="phone"}
                 
                />
                <label htmlFor="mode-phone">Phone Call</label>

                <input
                  type="radio"
                  name="contactMode"
                  id="mode-email"
                       value="email"
                onChange={(e)=>setmode(e.target.value)}
                   checked={mode=="email"}
                />
                <label htmlFor="mode-email">Email</label>

                <input
                  type="radio"
                  name="contactMode"
                  id="mode-visit"
                       value="visit"
                onChange={(e)=>setmode(e.target.value)}
                   checked={mode=="visit"}
                />
                <label htmlFor="mode-visit">Campus Visit</label>
              </div>
            </div>

            {/* Message Box */}
            <div className="enq-group">
              <label htmlFor="enq-message" className="enq-label">
                Your Question or Message
              </label>
              <textarea
                id="enq-message"
                className="enq-textarea"
                rows="4"
                placeholder="Write your enquiry details here..."
                value={message}
                onChange={(e)=>setmessage(e.target.value)}
                required
              ></textarea>
            </div>

            {/* Confirmation Checkbox */}
            <label className="enq-checkbox" htmlFor="enq-confirm">
              <input type="checkbox" id="enq-confirm" required />
              <span>
                I confirm that my contact details are accurate for follow-up.
              </span>
            </label>

            {/* Form Buttons */}
            <div className="enq-actions">
              <button type="submit" className="enq-submit-btn">
                <Send size={16} />
                <span>Submit Enquiry</span>
              </button>
              <button type="reset" className="enq-reset-btn">
                Clear Form
              </button>
            </div>
          </form>

          {/* Simple Info Strip at Bottom */}
          <div className="enq-info-strip">
            <div className="enq-info-item">
              <Clock size={16} />
              <span>Office Hours: Mon – Sat, 9:00 AM – 5:30 PM</span>
            </div>
            <div className="enq-info-item">
              <HelpCircle size={16} />
              <span>Support: admissions@campus.edu</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
