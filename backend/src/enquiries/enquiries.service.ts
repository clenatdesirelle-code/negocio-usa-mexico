import { Injectable, ServiceUnavailableException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import nodemailer from "nodemailer";
import { CreateEnquiryDto } from "./dto/create-enquiry.dto";

@Injectable()
export class EnquiriesService {
  constructor(private readonly config: ConfigService) {}

  async send(enquiry: CreateEnquiryDto): Promise<void> {
    const host = this.config.get<string>("SMTP_HOST");
    const portValue = this.config.get<string>("SMTP_PORT");
    const secureValue = this.config.get<string>("SMTP_SECURE");
    const user = this.config.get<string>("SMTP_USER");
    const password = this.config.get<string>("SMTP_PASSWORD");
    const from = this.config.get<string>("MAIL_FROM");
    const to = this.config.get<string>("MAIL_TO");

    if (!host || !portValue || !secureValue || !user || !password || !from || !to) {
      throw new ServiceUnavailableException("Email delivery is not configured.");
    }

    const port = Number(portValue);
    if (!Number.isInteger(port) || port < 1 || port > 65535 ||
      !["true", "false"].includes(secureValue)) {
      throw new ServiceUnavailableException("Email delivery configuration is invalid.");
    }

    const transport = nodemailer.createTransport({
      host,
      port,
      secure: secureValue === "true",
      auth: { user, pass: password },
    });

    try {
      await transport.sendMail({
        from,
        to,
        replyTo: enquiry.email,
        subject: `Website enquiry (${enquiry.language})`,
        text: [
          `Name: ${enquiry.name}`,
          `Email: ${enquiry.email}`,
          `Company: ${enquiry.company || "Not provided"}`,
          `Language: ${enquiry.language}`,
          "",
          enquiry.message,
        ].join("\n"),
      });
    } finally {
      transport.close();
    }
  }
}
