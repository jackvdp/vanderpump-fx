import emailjs from "emailjs-com";
import emailJSKeys from "../data/emailjs.json";

const SERVICE_ID = "service_3ocychf";
const TEMPLATE_ID = "template_24yb3xb";

// Resolves once EmailJS accepts the message and rejects if it does not, so the
// form can show the real outcome.
export function sendEnquiry({ name, email, message }) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { from_name: name, reply_to: email, message },
    emailJSKeys.userID
  );
}
