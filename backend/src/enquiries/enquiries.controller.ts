import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { EnquiriesService } from "./enquiries.service";
import { CreateEnquiryDto } from "./dto/create-enquiry.dto";

@Controller("enquiries")
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  @HttpCode(HttpStatus.ACCEPTED)
  async create(@Body() enquiry: CreateEnquiryDto) {
    await this.enquiriesService.send(enquiry);
    return { message: "Enquiry sent." };
  }
}
