import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  MessageSquare,
  Pencil,
  Save,
  Trash2,
} from "lucide-react";
import "./detail.css";
import { useState } from "react";

export const Detail = () => {

const location=useLocation()
const data=location.state
const navigate=useNavigate()

 const[name,setname]=useState("")
    const[email,setemail]=useState("")
    const[phone,setphone]=useState("")
    const[city,setcity]=useState("")
    const[course,setcourse]=useState("")
    const[topic,settopic]=useState("")
    const[mode,setmode]=useState("")
    const[message,setmessage]=useState("")
    const [upid, setupid] = useState("")
      const[status,setstatus]=useState( location.state?.status||"pending")


// delete api of enquiry 

const del =async(id)=>{
  const confirm= window.confirm("Do you want to  delete data ?")
  if(confirm==true){
    const remove=await fetch(`https://student-enquiry.onrender.com/api/deletedata/${id}`,{method:"delete"})
    if(remove.ok){
      const rem=await remove.json()
      if(rem.statuscode==1){
        alert("Deleted successfully")
        navigate("/admin")
      }
      else{
        alert("data is not deleted ")
      }
    }
  }
}
// update api 

const updatedata=(value)=>{
  setname(value.name)
  setemail(value.email)
  setphone(value.phone)
  setcity(value.city)
  setcourse(value.course)
  settopic(value.topic)
  setmode(value.mode)
  setmessage(value.message)
  setupid(value._id)
  setstatus(value.status || "pending")
  window.scrollTo({top:400,behavior:"smooth"})
}

const onupdate = async()=>{

const data=await fetch(`https://student-enquiry.onrender.com/api/updatedata/${upid}`,{method:"put",
  body:JSON.stringify({name,email,phone,city,course,topic,mode,message,status}),
  headers:{"content-type":"application/json"}

})
if(data.ok){
  const up =await data.json()
  if(up.statuscode==1){
    alert("form updated")
    navigate("/admin")
    setname("")
    setemail("")
    setphone("")
    setcity("")
    setcourse("")
    settopic("")
    setmode("")
    setmessage("")
    setupid("")
    setstatus("")

  }
  else{
    alert("an error occured")
  }
}


}




  return (
    <div className="detail-page">
      {/* Top Classic Header */}
      <header className="detail-topbar">
        <div className="detail-brand">
          <div className="detail-brand-icon">
            <GraduationCap size={22} strokeWidth={1.7} />
          </div>
          <div>
            <span className="detail-brand-name">Student Enquiry Portal</span>
            <span className="detail-brand-tag">Enquiry Details</span>
          </div>
        </div>

        <Link to="/admin" className="detail-back-top">
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </Link>
      </header>

      {/* Main Card */}
      <main className="detail-container">
        <div className="detail-card">
          <div className="detail-header">
            <p className="detail-eyebrow">Student Enquiry Record</p>
            <h1>{data?.name}</h1>
            <div className="detail-badges">
              <span className="detail-mode-badge">
                Preferred Contact: Phone Call
              </span>
              <span className="detail-status-pill">
                Status: {data?.status || "pending"}
              </span>
            </div>
          </div>

          {/* Student & Enquiry Details Grid */}
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">
                <User size={15} /> Student Name
              </span>
              <p className="detail-value">{data?.name}</p>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                <Mail size={15} /> Email Address
              </span>
              <p className="detail-value">{data?.email}</p>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                <Phone size={15} /> Phone Number
              </span>
              <p className="detail-value">{data?.phone}</p>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                <MapPin size={15} /> City / Location
              </span>
              <p className="detail-value">{data?.city}</p>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                <BookOpen size={15} /> Course Interested In
              </span>
              <p className="detail-value">{data?.course}</p>
            </div>

            <div className="detail-item">
              <span className="detail-label">
                <BookOpen size={15} /> Enquiry Topic
              </span>
              <p className="detail-value">{data?.topic}</p>
            </div>
          </div>

          {/* Full Message Box */}
          <div className="detail-message-box">
            <span className="detail-label">
              <MessageSquare size={15} /> Question / Message
            </span>
            <p className="detail-message">
            {data?.message}
            </p>
          </div>

          {/* Footer Actions */}
          <div className="detail-footer">
            <span className="detail-id">{data?.userid}</span>
            <div className="detail-actions">
              {/* Button 1: Add onClick={onupdate} here to fill values */}
              <button type="button" className="detail-update-btn"  onClick={()=>updatedata(data)}>
                <Pencil size={15} />
                <span>Update</span>
              </button>

              {/* Button 2: Add onClick={...} here for your update API call */}
              <button type="button" className="detail-save-btn" onClick={onupdate}>
                <Save size={15} />
                <span>Save Update</span>
              </button>

              <button type="button" className="detail-delete-btn" onClick={()=>del(data._id)}>
                <Trash2 size={15} />
                <span>Delete</span>
              </button>
              <Link to="/admin" className="detail-primary-btn">
                <ArrowLeft size={16} />
                <span>Back to All Enquiries</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Simple Edit Form Section (Connect your useState values here) */}
        <div className="detail-card">
          <div className="detail-header">
            <p className="detail-eyebrow">Edit Record</p>
            <h2 className="detail-edit-title">Update Enquiry Details</h2>
          </div>

          <div className="detail-grid">
            <div className="detail-edit-group">
              <label htmlFor="edit-name">Student Name</label>
              <input type="text" id="edit-name" placeholder="Student name"  value={name} onChange={(e)=>setname(e.target.value)}/>
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-email">Email Address</label>
              <input type="email" id="edit-email" placeholder="Email address" value={email} onChange={(e)=>setemail(e.target.value)}/>
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-phone">Phone Number</label>
              <input type="tel" id="edit-phone" placeholder="Phone number" value={phone} onChange={(e)=>setphone(e.target.value)} />
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-city">City / Location</label>
              <input type="text" id="edit-city" placeholder="City" value={city} onChange={(e)=>setcity(e.target.value)} />
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-course">Course</label>
              <input type="text" id="edit-course" placeholder="Course"  value={course} onChange={(e)=>setcourse(e.target.value)}/>
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-topic">Topic</label>
              <input type="text" id="edit-topic" placeholder="Topic"  value={topic} onChange={(e)=>settopic(e.target.value)}/>
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-mode">Contact Mode</label>
              <input type="text" id="edit-mode" placeholder="phone / email / visit" value={mode} onChange={(e)=>setmode(e.target.value)} />
            </div>

            <div className="detail-edit-group">
              <label htmlFor="edit-message">Message</label>
              <input type="text" id="edit-message" placeholder="Enquiry message" value={message} onChange={(e)=>setmessage(e.target.value)} />
            </div>

            {/* Enquiry Status Bar (Pure HTML Radio Pills - Connect state/API later) */}
            <div className="detail-edit-group detail-edit-full">
              <label>Enquiry Status</label>
              <div className="detail-status-bar">
                <input
                  type="radio"
                  name="detailStatus"
                  id="det-pending"
                  value="pending"
                  checked={status==="pending"}
                 
                  onChange={(e)=>setstatus(e.target.value)}

                />
                <label htmlFor="det-pending" className="det-pending"  >
                  Pending
                </label>

                <input
                  type="radio"
                  name="detailStatus"
                  id="det-review"
                  value="progress"
                        checked={status==="progress"}
                   onChange={(e)=>setstatus(e.target.value)}
                />
                <label htmlFor="det-review" className="det-review">
                  In progress
                </label>

                <input
                  type="radio"
                  name="detailStatus"
                  id="det-resolved"
                  value="resolved"
                        checked={status==="resolved"}
                   onChange={(e)=>setstatus(e.target.value)}
                />
                <label htmlFor="det-resolved" className="det-resolved">
                  Resolved
                </label>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
