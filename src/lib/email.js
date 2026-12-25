import emailjs from '@emailjs/browser';

export async function sendSchoolEmail({
  templateType,
  formType,
  name,
  phone,
  email = '',
  subject = '',
  message = '',
  studentName = '',
  classApplying = '',
  previousSchool = '',
}) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const templateIdVariable =
    templateType === 'contact'
      ? 'VITE_EMAILJS_CONTACT_TEMPLATE_ID'
      : templateType === 'admission'
        ? 'VITE_EMAILJS_ADMISSION_TEMPLATE_ID'
        : null;
  const templateId = templateType === 'contact'
    ? import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID
    : templateType === 'admission'
      ? import.meta.env.VITE_EMAILJS_ADMISSION_TEMPLATE_ID
      : undefined;

  if (!templateIdVariable) {
    throw new Error(`Unsupported EmailJS template type: ${templateType}`);
  }

  const missingConfig = [
    !serviceId && 'VITE_EMAILJS_SERVICE_ID',
    !templateId && templateIdVariable,
    !publicKey && 'VITE_EMAILJS_PUBLIC_KEY',
  ].filter(Boolean);

  if (missingConfig.length > 0) {
    throw new Error(
      `EmailJS is not configured. Add ${missingConfig.join(', ')} to .env.local and restart the dev server.`
    );
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      form_type: formType,
      from_name: name,
      from_email: email,
      reply_to: email,
      phone,
      subject,
      message,
      student_name: studentName,
      class_applying: classApplying,
      previous_school: previousSchool,
    },
    { publicKey }
  );
}
