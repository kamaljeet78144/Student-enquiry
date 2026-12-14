import { Link } from "react-router-dom";
import {
  GraduationCap,
  Inbox,
  Clock,
  CheckCircle2,
  MessageSquare,
  Search,
  LogOut,
  FileText,
} from "lucide-react";
import "./admindash.css";
import { useEffect, useState } from "react";
import axios from "axios";

export const Admin = () => {
  const [enquiry,setenquiry]=useState([])
  const[total,settotal]=useState("")
  const[pending,setpending]=useState("")
  const[progress,setprogress]=useState("")
  const[resolved,setresolved]=useState("")
  const[course,setcourse]=useState("all")
  const[status,setstatus]=useState("all")



  useEffect(()=> { dataa(); getstatus()},[])


  // get api from enquiry form  enquiry.jsx 

  const dataa=async()=>{
    try{
      const enqdata=await axios.get("https://student-enquiry.onrender.com/api/allenquires")
      if(enqdata.data.statuscode==1){
        setenquiry(enqdata.data.enquirydata)
      }
      else{
         alert("not found anything")
      }
    }
    catch(err){
      alert(err)
    }
  }

  // get api  from  enquiry model schema for show total, count 

  const getstatus=async()=>{
    const res=await axios.get("https://student-enquiry.onrender.com/api/status")
    settotal(res.data.total)
    setpending(res.data.pending)
    setprogress(res.data.progress)
    setresolved(res.data.resolved)
  }

  // Filter data 

  const filterdata=enquiry.filter((a)=>{
    return(
      (course==="all" || a.course===course)&&
      (status==="all"|| a.status===status)
    )
  })


  return (
    <div className="admin-page">
      {/* Top Classic Navigation Bar */}
      <header className="admin-topbar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <GraduationCap size={22} strokeWidth={1.7} />
          </div>
          <div>
            <span className="admin-brand-name">Student Enquiry Portal</span>
            <span className="admin-brand-tag">Admin Dashboard</span>
          </div>
        </div>

        <nav className="admin-nav">
          <Link to="/enquiry" className="admin-nav-link">
            <FileText size={15} />
            <span>Enquiry Form</span>
          </Link>
          <Link to="/" className="admin-nav-link admin-logout-btn">
            <LogOut size={15} />
            <span>Logout</span>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="admin-container">
        {/* Welcome Heading */}
        <div className="admin-header">
          <div>
            <p className="admin-eyebrow">Management Overview</p>
            <h1>All Student Enquiries</h1>
            <p className="admin-subtitle">
              Review incoming student questions, preferred contact modes, and
              course interests in one place.
            </p>
          </div>
        </div>

        {/* Summary Stat Cards */}
        <section className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon stat-icon-total">
              <Inbox size={20} />
            </div>
            <div>
              <span className="stat-label">Total Enquiries</span>
              <h2 className="stat-value">{total}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-pending">
              <Clock size={20} />
            </div>
            <div>
              <span className="stat-label">Pending Review</span>
              <h2 className="stat-value">{pending}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-contacted">
              <MessageSquare size={20} />
            </div>
            <div>
              <span className="stat-label">In Progress</span>
              <h2 className="stat-value">{progress}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-resolved">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <span className="stat-label">Resolved</span>
              <h2 className="stat-value">{resolved}</h2>
            </div>
          </div>
        </section>

        {/* Enquiries Table Card */}
        <section className="admin-table-card">
          {/* Search & Filter Toolbar (Static HTML - No useState needed) */}
          <div className="table-toolbar">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search by student name, email, or city..."
              />
            </div>

            <div className="filter-group">
              <select className="filter-select" value={course} onChange={(e)=>setcourse(e.target.value)}>
                <option value="all">All Courses</option>
                <option value="cs">Computer Science</option>
                <option value="business">Business &amp; Management</option>
                <option value="engineering">Engineering</option>
                <option value="design">Arts &amp; Design</option>
                <option value="commerce">Commerce &amp; Finance</option>
              </select>

              <select className="filter-select" value={status} onChange={(e)=>setstatus(e.target.value)}>
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* Responsive Enquiries Table */}
          <div className="table-wrap">
            <table className="enquiry-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Phone &amp; City</th>
                  <th>Course</th>
                  <th>Topic</th>
                  <th>Contact Mode</th>
                  <th>Message</th>
                  <th>Detail</th>
                </tr>
              </thead>

              <tbody>
                {/* Sample Row 1 (Replace with .map() when connecting backend) */}
              
              {filterdata.map((a,index)=>
              
                <tr key={index}>
                  <td>
                    <div className="student-name">{a.name}</div>
                    <div className="student-email">{a.email}</div>
                  </td>
                  <td>
                    <div>{a.phone}</div>
                    <div className="cell-muted">{a.city}</div>
                  </td>
                  <td>{a.course}</td>
                  <td>{a.topic}</td>
                  <td>
                    <span className="mode-pill">{a.mode}</span>
                  </td>
                  <td className="message-cell">
{a.message}                  </td>
                 
                  <td>
                    <Link to="/detail" state={a} className="detail-btn">
                      View Detail
                    </Link>
                  </td>
                </tr>
)}
             
               


               
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};
