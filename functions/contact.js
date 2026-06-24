const { validateContactForm, ValidationError } = require('./validators');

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
    const validated = validateContactForm(data);

    const message = (
      `Hello Archi's Interior's!\n` +
      `I just filled the contact form on your website.\n\n` +
      `Name: ${validated.name}\n` +
      `Email: ${validated.email}\n` +
      `Phone: ${validated.phone || "Not provided"}\n` +
      `Service: ${validated.service || "Not specified"}\n\n` +
      `Message:\n${validated.message}`
    );

    console.log(`[Contact] ${validated.name} <${validated.email}>`);

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Message ready! WhatsApp will open with your details pre-filled.",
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

    console.error("Contact error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: "Server error. Please try again.",
      }),
    };
  }
};
