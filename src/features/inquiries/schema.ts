import { z } from "zod";

const sharedFields = {
  name: z.string().trim().min(2, "Enter your name.").max(120),
  organization: z.string().trim().max(160),
  email: z.email("Enter a valid email address.").trim().max(254),
  phone: z.string().trim().max(40),
  product: z.string().trim().max(160),
  requirements: z.string().trim().max(2000),
  message: z.string().trim().min(8, "Add a little more detail so your inquiry is clear.").max(4000),
  website: z.string().max(200),
  startedAt: z.number().int().positive(),
  submissionKey: z.uuid(),
  turnstileToken: z.string().max(2048),
  sourcePath: z.string().max(200).regex(/^\/(?!\/)[\w./%-]*$/),
};

export const contactInquirySchema = z.object({
  ...sharedFields,
  kind: z.literal("contact"),
  topic: z.string().trim().min(1, "Choose an inquiry topic.").max(80),
  quantity: z.literal("").default("").transform(() => null),
});

export const quoteInquirySchema = z.object({
  ...sharedFields,
  kind: z.literal("quote"),
  organization: sharedFields.organization.min(2, "Enter your organization or facility."),
  phone: sharedFields.phone.min(7, "Enter a phone number MMS can use to follow up."),
  product: sharedFields.product.min(2, "Name the product or equipment type."),
  topic: z.literal("").default(""),
  quantity: z.string().trim().regex(/^\d+$/, "Enter a whole-number quantity.").transform(Number).pipe(z.number().int().positive().max(2147483647, "Enter a smaller quantity.")),
});

export type ContactInquiryInput = z.input<typeof contactInquirySchema>;
export type QuoteInquiryInput = z.input<typeof quoteInquirySchema>;
export type InquiryInput = z.output<typeof contactInquirySchema> | z.output<typeof quoteInquirySchema>;
export type InquiryKind = InquiryInput["kind"];

export function inquirySchemaFor(kind: unknown) {
  return kind === "quote" ? quoteInquirySchema : contactInquirySchema;
}
