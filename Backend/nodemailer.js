import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendEmail = async ({
  from = process.env.SENDER_EMAIL,
  to,
  subject = "Welcome to Varworld!",
  text = `Welcome to Varworld website.Your account has been created with email id:${to}`,
}) => {
  console.log("SMTP USER:", process.env.SMTP_USER);
  console.log("SMTP PASSWORD:", process.env.SMTP_PASSWORD);
  const mailres = await transporter.sendMail({
    from,
    to,
    text,
    subject,
  });
  console.log(mailres);
};
export default transporter;
