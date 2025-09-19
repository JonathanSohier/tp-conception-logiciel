import { Injectable } from '@nestjs/common';
import { OrderRepositoryInterface } from '../../domain/port/product-repository.interface';
import { PdfGeneratorServiceInterface } from '../../domain/port/email-service.interface';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class GenerateOrderInvoiceService {
  constructor(
    private readonly orderRepository: OrderRepositoryInterface,
    private readonly pdfGenerator: PdfGeneratorServiceInterface,
  ) {}

  public async execute(orderId: string): Promise<Buffer> {
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundException('Commande introuvable');
    }

    const invoiceData = order.getOrderInvoiceData();

    return this.pdfGenerator.generatePdf(invoiceData);
  }
}