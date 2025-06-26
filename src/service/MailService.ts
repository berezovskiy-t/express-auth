import * as nodemailer from 'nodemailer';

import { env } from '../../env';

class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT),
      secure: false,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  }

  async sendActivationMail(to: string, link: string) {
    await this.transporter.sendMail({
      from: env.SMTP_USER,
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
