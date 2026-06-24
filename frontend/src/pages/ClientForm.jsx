import React, { useState, useCallback } from 'react';
import { submitProject } from '../utils/api';
import './ClientForm.css';

// ── Step definitions ───────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Personal Details',   icon: '👤' },
  { id: 2, label: 'Project Info',       icon: '🏗' },
  { id: 3, label: 'Preferences',        icon: '🎨' },
  { id: 4, label: 'Review & Submit',    icon: '✅' },
];

const INITIAL = {
  name: "", email: "", phone: "", city: "",
  project_type: "", property_type: "", location: "", area: "", budget: "",
  style_preference: "", timeline: "", vastu_required: false, description: "",
};

// ── Per-field validators ───────────────────────────────────────────────────
const VALIDATORS = {
  name: (v) => !v.trim() ? "Full name is required." : v.trim().length < 2 ? "At least 2 characters." : null,
  email: (v) => !v.trim() ? "Email is required." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email." : null,
  phone: (v) => {
    if (!v.trim()) return "Phone number is required.";
    const d = v.replace(/[\s\-\(\)\+]/g, "");
    if (!/^\d+$/.test(d)) return "Numbers only.";
    if (d.length < 7 || d.length > 15) return "Must be 7–15 digits.";
    return null;
  },
  project_type:  (v) => !v ? "Please select a service." : null,
  property_type: (v) => !v ? "Please select a property type." : null,
  location:      (v) => !v.trim() ? "Project location is required." : null,
  area:          (v) => !v ? "Please select an area range." : null,
  budget:        (v) => !v ? "Please select a budget range." : null,
};

// Fields required per step (for step-level validation)
const STEP_FIELDS = {
  1: ["name", "email", "phone"],
  2: ["project_type", "property_type", "location", "area", "budget"],
  3: [],
};

export default function ClientForm() {
  const [step, setStep]     = useState(1);
  const [form, setForm]     = useState(INITIAL);
  const [touched, setTouched]   = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting]   = useState(false);
  const [result, setResult] = useState(null); // { success, message, wa, sub_id }

  // ── Validate a single field ──────────────────────────────────
  const validateField = useCallback((name, value) => {
    return VALIDATORS[name] ? VALIDATORS[name](value) : null;
  }, []);

  // ── Handle input change ────────────────────────────────────
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setForm((p) => ({ ...p, [name]: val }));
    if (touched[name]) {
      setFieldErrors((p) => ({ ...p, [name]: validateField(name, val) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setFieldErrors((p) => ({ ...p, [name]: validateField(name, value) }));
  };

  // ── Validate all fields for current step ─────────────────────
  const validateStep = (stepNum) => {
    const fields = STEP_FIELDS[stepNum] || [];
    const errs = {};
    let valid = true;
    const newTouched = { ...touched };

    fields.forEach((k) => {
      const err = validateField(k, form[k]);
      newTouched[k] = true;
      if (err) { errs[k] = err; valid = false; }
    });

    setTouched(newTouched);
    setFieldErrors((p) => ({ ...p, ...errs }));
    return valid;
  };

  const goNext = () => {
    if (validateStep(step)) setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => s - 1);

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const data = await submitProject(form);
      setResult({
        success: true,
        message: data.message,
        wa: data.whatsapp_url,
        sub_id: data.submission_id,
      });
      setStep(5);
        setTimeout(() => window.open(data.whatsapp_url, '_blank'), 600);
    } catch (err) {
      if (err.field) {
        setFieldErrors((p) => ({ ...p, [err.field]: err.message }));
        // Go back to step that has that field
        const stepWithField = Object.entries(STEP_FIELDS).find(([, fields]) =>
          fields.includes(err.field)
        );
        if (stepWithField) setStep(Number(stepWithField[0]));
      }
      setResult({ success: false, message: err.message || "Submission failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // ── Field class helper ────────────────────────────────────────
  const fc = (name) =>
    `form-input ${touched[name] && fieldErrors[name] ? "field-error" : ""} ${touched[name] && !fieldErrors[name] && form[name] ? "field-valid" : ""}`;

  const FErr = ({ name }) =>
    touched[name] && fieldErrors[name]
      ? <span className="field-err-msg">{fieldErrors[name]}</span>
      : null;

  // ─────────────────────────────────────────────────────────────
  return (
    <div className="client-form-page">
      <div className="page-header">
        <div className="page-header-inner">
          <p className="section-label">Start Your Journey</p>
          <h1>Project <em>Brief</em></h1>
          <p>Share your vision — we'll craft the perfect proposal</p>
        </div>
      </div>

      <section className="cf-section">
        <div className="cf-container">

          {/* STEP INDICATOR */}
          {step <= 4 && (
            <div className="cf-steps">
              {STEPS.map((s, i) => (
                <React.Fragment key={s.id}>
                  <div className={`cf-step-dot ${step === s.id ? "active" : ""} ${step > s.id ? "done" : ""}`}>
                    <span className="csd-icon">{step > s.id ? "✓" : s.icon}</span>
                    <span className="csd-label">{s.label}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`cf-connector ${step > s.id ? "done" : ""}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* ── STEP 1: Personal Details ── */}
          {step === 1 && (
            <div className="cf-card">
              <div className="cf-card-header">
                <span className="cf-step-num">01</span>
                <div>
                  <h2>Personal <em>Details</em></h2>
                  <p>Tell us who you are so we can personalise your experience.</p>
                </div>
              </div>
              <div className="cf-fields">
                <div className="field-row-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className={fc("name")} name="name" value={form.name}
                      onChange={handleChange} onBlur={handleBlur} placeholder="Your full name" />
                    <FErr name="name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input className={fc("phone")} name="phone" value={form.phone}
                      onChange={handleChange} onBlur={handleBlur} placeholder="+91 XXXXX XXXXX" />
                    <FErr name="phone" />
                  </div>
                </div>
                <div className="field-row-2">
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className={fc("email")} name="email" type="email" value={form.email}
                      onChange={handleChange} onBlur={handleBlur} placeholder="your@email.com" />
                    <FErr name="email" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your City</label>
                    <select className="form-select" name="city" value={form.city} onChange={handleChange}>
                      <option value="">Select city...</option>
                      <option>Ahmedabad</option>
                      <option>Udaipur</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="cf-actions single">
                <button className="btn-gold cf-btn" onClick={goNext}>
                  Next: Project Info →
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 2: Project Info ── */}
          {step === 2 && (
            <div className="cf-card">
              <div className="cf-card-header">
                <span className="cf-step-num">02</span>
                <div>
                  <h2>Project <em>Information</em></h2>
                  <p>Help us understand the scope of your project.</p>
                </div>
              </div>
              <div className="cf-fields">
                <div className="field-row-2">
                  <div className="form-group">
                    <label className="form-label">Service Required *</label>
                    <select className={`form-select ${touched.project_type && fieldErrors.project_type ? "field-error" : ""}`}
                      name="project_type" value={form.project_type}
                      onChange={handleChange} onBlur={handleBlur}>
                      <option value="">Select service...</option>
                      <option>Interior Design</option>
                      <option>Exterior Design</option>
                      <option>Decoration & Styling</option>
                      <option>Landscaping</option>
                      <option>Vastu Consultancy</option>
                      <option>Full Project (Multiple Services)</option>
                    </select>
                    <FErr name="project_type" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Property Type *</label>
                    <select className={`form-select ${touched.property_type && fieldErrors.property_type ? "field-error" : ""}`}
                      name="property_type" value={form.property_type}
                      onChange={handleChange} onBlur={handleBlur}>
                      <option value="">Select type...</option>
                      <option>Apartment / Flat</option>
                      <option>Independent House / Bungalow</option>
                      <option>Villa</option>
                      <option>Office / Commercial</option>
                      <option>Showroom / Retail</option>
                      <option>Other</option>
                    </select>
                    <FErr name="property_type" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Project Location *</label>
                  <input className={fc("location")} name="location" value={form.location}
                    onChange={handleChange} onBlur={handleBlur} placeholder="Area, City (e.g. Navrangpura, Ahmedabad)" />
                  <FErr name="location" />
                </div>
                <div className="field-row-2">
                  <div className="form-group">
                    <label className="form-label">Approximate Area *</label>
                    <select className={`form-select ${touched.area && fieldErrors.area ? "field-error" : ""}`}
                      name="area" value={form.area} onChange={handleChange} onBlur={handleBlur}>
                      <option value="">Select area...</option>
                      <option>Below 500 sq ft</option>
                      <option>500 – 1000 sq ft</option>
                      <option>1000 – 2000 sq ft</option>
                      <option>2000 – 3500 sq ft</option>
                      <option>3500 – 5000 sq ft</option>
                      <option>Above 5000 sq ft</option>
                    </select>
                    <FErr name="area" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Budget Range *</label>
                    <select className={`form-select ${touched.budget && fieldErrors.budget ? "field-error" : ""}`}
                      name="budget" value={form.budget} onChange={handleChange} onBlur={handleBlur}>
                      <option value="">Select budget...</option>
                      <option>Below ₹5 Lakhs</option>
                      <option>₹5 – 10 Lakhs</option>
                      <option>₹10 – 20 Lakhs</option>
                      <option>₹20 – 50 Lakhs</option>
                      <option>₹50 Lakhs – 1 Crore</option>
                      <option>Above ₹1 Crore</option>
                    </select>
                    <FErr name="budget" />
                  </div>
                </div>
              </div>
              <div className="cf-actions">
                <button className="btn-primary cf-btn" onClick={goBack}><span>← Back</span></button>
                <button className="btn-gold cf-btn" onClick={goNext}>Next: Preferences →</button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Preferences ── */}
          {step === 3 && (
            <div className="cf-card">
              <div className="cf-card-header">
                <span className="cf-step-num">03</span>
                <div>
                  <h2>Design <em>Preferences</em></h2>
                  <p>Share your style and any special requirements.</p>
                </div>
              </div>
              <div className="cf-fields">
                <div className="field-row-2">
                  <div className="form-group">
                    <label className="form-label">Design Style</label>
                    <select className="form-select" name="style_preference" value={form.style_preference} onChange={handleChange}>
                      <option value="">Select style...</option>
                      <option>Modern / Contemporary</option>
                      <option>Luxury / High-end</option>
                      <option>Minimal / Clean</option>
                      <option>Traditional / Classic</option>
                      <option>Indo-Western Fusion</option>
                      <option>Not Sure – Need Guidance</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Expected Timeline</label>
                    <select className="form-select" name="timeline" value={form.timeline} onChange={handleChange}>
                      <option value="">Select timeline...</option>
                      <option>ASAP (Within 1 Month)</option>
                      <option>1 – 3 Months</option>
                      <option>3 – 6 Months</option>
                      <option>6 Months – 1 Year</option>
                      <option>Planning Stage (No Rush)</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Project Description</label>
                  <textarea className="form-textarea" name="description" value={form.description}
                    onChange={handleChange} rows={5}
                    placeholder="Describe your dream space, inspirations, special requirements..." />
                  <div className="textarea-meta">
                    <span />
                    <span className={`char-count ${form.description.length > 1800 ? "warn" : ""}`}>
                      {form.description.length}/2000
                    </span>
                  </div>
                </div>
                <label className="vastu-toggle">
                  <input type="checkbox" name="vastu_required" checked={form.vastu_required} onChange={handleChange} />
                  <span className={`vt-box ${form.vastu_required ? "checked" : ""}`}>
                    {form.vastu_required ? "✓" : ""}
                  </span>
                  <span>Include Vastu Consultancy with this project</span>
                </label>
              </div>
              <div className="cf-actions">
                <button className="btn-primary cf-btn" onClick={goBack}><span>← Back</span></button>
                <button className="btn-gold cf-btn" onClick={goNext}>Review & Submit →</button>
              </div>
            </div>
          )}

          {/* ── STEP 4: Review ── */}
          {step === 4 && (
            <div className="cf-card">
              <div className="cf-card-header">
                <span className="cf-step-num">04</span>
                <div>
                  <h2>Review Your <em>Brief</em></h2>
                  <p>Please verify all details before submitting.</p>
                </div>
              </div>

              {result && !result.success && (
                <div className="form-error" style={{marginBottom:"1.5rem"}}>
                  {result.message}
                </div>
              )}

              <div className="review-table">
                {[
                  ["Personal", [
                    ["Full Name",    form.name],
                    ["Phone",        form.phone],
                    ["Email",        form.email],
                    ["City",         form.city || "Not specified"],
                  ]],
                  ["Project", [
                    ["Service",      form.project_type],
                    ["Property",     form.property_type],
                    ["Location",     form.location],
                    ["Area",         form.area],
                    ["Budget",       form.budget],
                  ]],
                  ["Preferences", [
                    ["Style",        form.style_preference || "Not specified"],
                    ["Timeline",     form.timeline || "Not specified"],
                    ["Vastu",        form.vastu_required ? "Yes, required" : "Not required"],
                  ]],
                ].map(([section, rows]) => (
                  <div className="rt-section" key={section}>
                    <div className="rt-section-title">{section}</div>
                    {rows.map(([label, value]) => (
                      <div className="rt-row" key={label}>
                        <span className="rt-label">{label}</span>
                        <span className="rt-value">{value}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {form.description && (
                <div className="review-desc">
                  <span className="rt-label">Description</span>
                  <p>{form.description}</p>
                </div>
              )}

              <div className="cf-actions">
                <button className="btn-primary cf-btn" onClick={goBack} disabled={submitting}>
                  <span>← Edit</span>
                </button>
                <button className="btn-gold cf-btn submit-final" onClick={handleSubmit} disabled={submitting}>
                  {submitting
                    ? <><span className="spinner" /> Submitting...</>
                    : "Submit Project Brief ✓"
                  }
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 5: Success ── */}
          {step === 5 && result?.success && (
            <div className="cf-card cf-success-card">
              <div className="success-icon-wrap">
                <span>✓</span>
              </div>
              <h2>Brief Submitted <em>Successfully!</em></h2>
              {result.sub_id && (
                <p className="sub-id-note">Reference ID: <strong>{result.sub_id}</strong></p>
              )}
              <p className="success-msg">{result.message}</p>
              <p className="success-note">
                Our team will contact you within <strong>24 hours</strong>.<br />
                For faster response, continue on WhatsApp.
              </p>
              {result.wa && (
                <a href={result.wa} className="btn-gold" target="_blank" rel="noreferrer"
                  style={{marginTop:"2rem", display:"inline-flex", alignItems:"center", gap:"0.6rem"}}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Continue on WhatsApp
                </a>
              )}
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
