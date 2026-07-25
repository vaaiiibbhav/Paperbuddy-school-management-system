export interface WhatsAppProvider {
  send(recipientContact: string, message: string): Promise<{ externalId: string }>
}

export class SimulatedWhatsAppProvider implements WhatsAppProvider {
  async send(_recipientContact: string, _message: string): Promise<{ externalId: string }> {
    return { externalId: `sim-${crypto.randomUUID()}` }
  }
}
