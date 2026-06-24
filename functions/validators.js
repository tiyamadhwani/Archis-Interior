class ValidationError {
  constructor(message, field = null) {
    this.message = message;
    this.field = field;
  }
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  if (!phone) return null;
  const digits = phone.replace(/[\s\-\(\)\+]/g, "");
  if (!/^\d+$/.test(digits)) return "Numbers only.";
  if (digits.length < 7 || digits.length > 15) return "Must be 7-15 digits.";
  return null;
}

function validateContactForm(data) {
  const errors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = "Full name is required.";
  } else if (data.name.trim().length < 2) {
    errors.name = "At least 2 characters.";
  }

  if (!data.email || !data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(data.email)) {
    errors.email = "Enter a valid email.";
  }

  if (data.phone) {
    const phoneErr = validatePhone(data.phone);
    if (phoneErr) errors.phone = phoneErr;
  }

  if (!data.message || !data.message.trim()) {
    errors.message = "Message is required.";
  } else if (data.message.trim().length < 10) {
    errors.message = "At least 10 characters.";
  }

  if (Object.keys(errors).length > 0) {
    const firstError = Object.keys(errors)[0];
    throw new ValidationError(errors[firstError], firstError);
  }

  return {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone ? data.phone.trim() : null,
    service: data.service || null,
    message: data.message.trim(),
  };
}

function validateProjectForm(data) {
  const errors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = "Full name is required.";
  } else if (data.name.trim().length < 2) {
    errors.name = "At least 2 characters.";
  }

  if (!data.email || !data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(data.email)) {
    errors.email = "Enter a valid email.";
  }

  if (!data.phone || !data.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else {
    const phoneErr = validatePhone(data.phone);
    if (phoneErr) errors.phone = phoneErr;
  }

  if (!data.project_type || !data.project_type.trim()) {
    errors.project_type = "Service type is required.";
  }

  if (!data.property_type || !data.property_type.trim()) {
    errors.property_type = "Property type is required.";
  }

  if (!data.location || !data.location.trim()) {
    errors.location = "Project location is required.";
  }

  if (!data.area || !data.area.trim()) {
    errors.area = "Area is required.";
  }

  if (!data.budget || !data.budget.trim()) {
    errors.budget = "Budget is required.";
  }

  if (Object.keys(errors).length > 0) {
    const firstError = Object.keys(errors)[0];
    throw new ValidationError(errors[firstError], firstError);
  }

  return {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    city: data.city ? data.city.trim() : null,
    project_type: data.project_type.trim(),
    property_type: data.property_type.trim(),
    location: data.location.trim(),
    area: data.area.trim(),
    budget: data.budget.trim(),
    style_preference: data.style_preference ? data.style_preference.trim() : null,
    timeline: data.timeline ? data.timeline.trim() : null,
    vastu_required: data.vastu_required === true || data.vastu_required === "true",
    description: data.description ? data.description.trim() : null,
  };
}

module.exports = { ValidationError, validateContactForm, validateProjectForm };
