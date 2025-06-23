import * as nodemailer from 'nodemailer';

class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendActivationMail(to: string, link: string) {
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: 'Account Activation',
      text: '',
      html: `
                <div>
                    <h1>For activation please follow the link</h1>
                    <a href="${link}">${link}</a>
                </div>
            `,
    });
  }
}

export default new MailService();
