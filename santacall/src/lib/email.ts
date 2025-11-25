import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT ?? 587);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const emailFrom = process.env.EMAIL_FROM ?? "no-reply@santacall.com";

export const transporter =
  smtpHost && smtpUser && smtpPass
    ? nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      })
    : null;

export async function sendOrderReadyEmail(to: string, childName: string) {
  if (!transporter) {
    console.info(
      "[SantaCall] Email prêt non envoyé car aucun SMTP n'est configuré.",
    );
    return;
  }

  await transporter.sendMail({
    from: emailFrom,
    to,
    subject: `La vidéo du Père Noël pour ${childName} est prête !`,
    html: `<p>Ho ho ho 👋</p>
  <p>La vidéo personnalisée de ${childName} est prête ! Vous pouvez la regarder et lancer l'appel simulé depuis votre tableau de bord.</p>
  <p>Joyeuses fêtes,<br/>L'équipe SantaCall 🎅</p>`,
  });
}
