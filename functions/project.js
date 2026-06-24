const { validateProjectForm, ValidationError } = require('./validators');

const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || "919727695656";

function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

exports.handler = async (event) => {
  // Only POST allowed
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false, error: "Method not allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const d = validateProjectForm(data);

    const message = (
      `Hello Archi's Interior's!\n` +
      `I submitted a project brief from your website.\n\n` +
      `--- Personal Details ---\n` +
      `Name: ${d.name}\n` +
      `Phone: ${d.phone}\n` +
      `Email: ${d.email}\n` +
      `City: ${d.city || "Not specified"}\n\n` +
      `--- Project Details ---\n` +
      `Service: ${d.project_type}\n` +
      `Property: ${d.property_type}\n` +
      `Location: ${d.location}\n` +
      `Area: ${d.area}\n` +
      `Budget: ${d.budget}\n\n` +
      `--- Preferences ---\n` +
      `Style: ${d.style_preference || "Not specified"}\n` +
      `Timeline: ${d.timeline || "Not specified"}\n` +
      `Vastu Required: ${d.vastu_required ? "Yes" : "No"}\n\n` +
      `--- Description ---\n` +
      `${d.description || "Not provided"}`
    );

    console.log(`[Project] ${d.name} <${d.email}> | ${d.project_type}`);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Brief ready! WhatsApp will open with all your project details.",
        whatsapp_url: waUrl(message),
      }),
    };
  } catch (err) {
    if (err instanceof ValidationError) {
      return {
        statusCode: 422,
        body: JSON.stringify({
          success: false,
          error: err.message,
          field: err.field,
        }),
      };
    }

    console.error("Project error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Server error. Please try again.",
      }),
    };
  }
};
