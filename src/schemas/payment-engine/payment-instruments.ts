import { z } from "zod";

export const paymentInstrumentSchema = z.object({
  id: z.string().uuid().optional(),
  payment_method_id: z.string().uuid(),
  institution_name: z.string().trim().min(1, "Institution name is required"),
  instrument_name: z.string().trim().min(1, "Instrument name is required"),
  instrument_details: z.record(z.unknown()).optional(),
  is_active: z.coerce.boolean().default(true),
});

export const createPaymentInstrumentSchema = paymentInstrumentSchema.omit({ id: true });
export const updatePaymentInstrumentSchema = paymentInstrumentSchema.partial();