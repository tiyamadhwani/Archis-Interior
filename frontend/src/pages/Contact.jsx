import React, { useState, useCallback } from 'react';
import { submitContact } from '../utils/api';
import './Contact.css';

const validators = {
  name:    v => !v.trim() ? "Full name is required." : v.trim().length < 2 ? "At least 2 characters." : null,
  email:   v => !v.trim() ? "Email is required." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email." : null,
  phone:   v => { if (!v) return null; const d = v.replace(/[\s\-\(\)\+]/g,""); if (!/^\d+$/.test(d)) return "Numbers only."; if (d.length<7||d.length>15) return "Must be 7-15 digits."; return null; },
  message: v => !v.trim() ? "Message is required." : v.trim().length < 10 ? "At least 10 characters." : null,
};

const INITIAL = { name:"", email:"", phone:"", service:"", message:"" };

export default function Contact() {
  const [form, setForm]         = useState(INITIAL);
  const [touched, setTouched]   = useState({});
  const [fieldErrors, setFE]    = useState({});
  const [status, setStatus]     = useState(null);
  const [loading, setLoading]   = useState(false);

  const vf = useCallback((n,v) => validators[n]?.(v) ?? null, []);

  const handleChange = e => {
    const {name,value} = e.target;
    setForm(p=>({...p,[name]:value}));
    if (touched[name]) setFE(p=>({...p,[name]:vf(name,value)}));
  };
  const handleBlur = e => {
    const {name,value} = e.target;
    setTouched(p=>({...p,[name]:true}));
    setFE(p=>({...p,[name]:vf(name,value)}));
  };
  const validateAll = () => {
    const errs={}; let ok=true;
    ["name","email","phone","message"].forEach(k=>{ const e=vf(k,form[k]); if(e){errs[k]=e;ok=false;} });
    setFE(errs); setTouched({name:true,email:true,phone:true,message:true});
    return ok;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateAll()) return;
    setLoading(true); setStatus(null);
    try {
      const data = await submitContact(form);
      setStatus({type:"success", msg:data.message, wa:data.whatsapp_url});
      setForm(INITIAL); setTouched({}); setFE({});
      setTimeout(() => window.open(data.whatsapp_url, "_blank"), 600);
    } catch(err) {
      if (err.field) setFE(p=>({...p,[err.field]:err.message}));
      setStatus({type:"error", msg:err.message||"Something went wrong. Please try again."});
    } finally { setLoading(false); }
  };

  const fc = n => `form-input ${touched[n]&&fieldErrors[n]?"field-error":""} ${touched[n]&&!fieldErrors[n]&&form[n]?"field-valid":""}`;

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">Get In Touch</p>
          <h1>Let's <em>Connect</em></h1>
          <p>We'd love to hear about your project</p>
        </div>
      </div>

      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">

            <div className="contact-info">
              <h2>Start a <em>Conversation</em></h2>
              <div className="gold-line left" />
              <p className="ci-intro">Whether you have a project in mind or just want to explore possibilities, we are here to help you create something extraordinary.</p>
              <div className="ci-items">
                {[
                  {icon:"📞",label:"Phone",items:["+91 97276 95656","+91 99280 83763"],links:["tel:9727695656","tel:9928083763"]},
                  {icon:"✉️",label:"Email",items:["archinterior2009@gmail.com"],links:["mailto:archinterior2009@gmail.com"]},
                  {icon:"📍",label:"Cities",items:["Ahmedabad, Gujarat","Udaipur, Rajasthan"],links:[null,null]},
                  {icon:"⏰",label:"Hours",items:["Mon – Sat: 10:00 AM – 7:00 PM"],links:[null]},
                ].map((item,i) => (
                  <div className="ci-item" key={i}>
                    <span className="ci-icon-wrap">{item.icon}</span>
                    <div className="ci-item-body">
                      <span className="ci-label">{item.label}</span>
                      {item.items.map((val,j) => item.links[j] ? <a href={item.links[j]} key={j}>{val}</a> : <span key={j}>{val}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/919727695656?text=Hello%2C+I+am+interested+in+Archi%27s+Interior%27s+services"
                 className="wa-btn" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat Directly on WhatsApp
              </a>
            </div>

            <div className="contact-form-wrap">
              <h3>Send a Message</h3>

              {status?.type === "success" ? (
                <div className="wa-success-box">
                  <div className="wa-success-top">
                    <div className="wa-check">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div>
                      <strong>Your message is ready!</strong>
                      <p>WhatsApp has opened with your details pre-filled. If it did not open automatically, click below.</p>
                    </div>
                  </div>
                  <a href={status.wa} target="_blank" rel="noreferrer" className="btn-gold wa-open-btn">Open WhatsApp</a>
                  <button className="btn-primary reset-btn" onClick={()=>setStatus(null)}><span>Send Another Message</span></button>
                </div>
              ) : (
                <>
                  {status?.type==="error" && <div className="form-error">{status.msg}</div>}
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className={fc("name")} name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} placeholder="Your full name" />
                        {touched.name&&fieldErrors.name&&<span className="field-err-msg">{fieldErrors.name}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input className={fc("phone")} name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur} placeholder="+91 XXXXX XXXXX" />
                        {touched.phone&&fieldErrors.phone&&<span className="field-err-msg">{fieldErrors.phone}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input className={fc("email")} name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="your@email.com" />
                      {touched.email&&fieldErrors.email&&<span className="field-err-msg">{fieldErrors.email}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Service Interested In</label>
                      <select className="form-select" name="service" value={form.service} onChange={handleChange}>
                        <option value="">Select a service...</option>
                        <option>Interior Design</option>
                        <option>Exterior Design</option>
                        <option>Decoration &amp; Styling</option>
                        <option>Landscaping</option>
                        <option>Vastu Consultancy</option>
                        <option>Multiple Services</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Your Message *</label>
                      <textarea className={`form-textarea ${touched.message&&fieldErrors.message?"field-error":""} ${touched.message&&!fieldErrors.message&&form.message?"field-valid":""}`}
                        name="message" value={form.message} onChange={handleChange} onBlur={handleBlur}
                        placeholder="Tell us about your project or query..." rows={5} />
                      <div className="textarea-meta">
                        {touched.message&&fieldErrors.message?<span className="field-err-msg">{fieldErrors.message}</span>:<span/>}
                        <span className={`char-count ${form.message.length>1800?"warn":""}`}>{form.message.length}/2000</span>
                      </div>
                    </div>
                    <button type="submit" className="btn-gold submit-btn" disabled={loading}>
                      {loading ? <><span className="spinner"/> Preparing...</> : "Send via WhatsApp"}
                    </button>
                    <p className="form-note">Your details will open pre-filled in WhatsApp for you to review and send.</p>
                  </form>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

      <a href="https://wa.me/919727695656?text=Hello%2C+I+am+interested+in+Archi%27s+Interior%27s+services"
         className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </div>
  );
}
