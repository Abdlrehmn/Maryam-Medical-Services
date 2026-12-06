"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, CircleCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { motionDuration } from "@/features/motion/motion-tokens";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  organization: z.string().trim(),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim(),
  topic: z.string().min(1, "Choose an inquiry topic."),
  product: z.string().trim(),
  quantity: z.string(),
  requirements: z.string().trim(),
  message: z.string().trim().min(8, "Add a little more detail so your inquiry is clear."),
});

const quoteSchema = contactSchema.extend({
  organization: z.string().trim().min(2, "Enter your organization or facility."),
  phone: z.string().trim().min(7, "Enter a phone number MMS can use to follow up."),
  product: z.string().trim().min(2, "Name the product or equipment type."),
  quantity: z.string().trim().regex(/^\d+$/, "Enter a whole-number quantity.").refine((value) => Number(value) > 0, "Quantity must be at least one."),
}).omit({ topic: true });

type FormFields = z.infer<typeof contactSchema>;
type FormVariant = "contact" | "quote";

const emptyFields: FormFields = { name: "", organization: "", email: "", phone: "", topic: "", product: "", quantity: "", requirements: "", message: "" };

export function InquiryForm({ variant, initialProduct = "" }: { variant: FormVariant; initialProduct?: string }) {
  const [fields, setFields] = useState<FormFields>({ ...emptyFields, product: initialProduct });
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [previewComplete, setPreviewComplete] = useState(false);
  const prefix = variant === "quote" ? "quote" : "contact";
  const isQuote = variant === "quote";

  function updateField<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setPreviewComplete(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = (isQuote ? quoteSchema : contactSchema).safeParse(fields);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof FormFields, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FormFields;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setPreviewComplete(false);
      document.getElementById(`${prefix}-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    setErrors({});
    setPreviewComplete(true);
  }

  function fieldProps(name: keyof FormFields) {
    const id = `${prefix}-${name}`;
    return { id, name, value: fields[name], onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => updateField(name, event.target.value), "aria-invalid": Boolean(errors[name]) || undefined, "aria-describedby": errors[name] ? `${id}-error` : undefined };
  }

  return (
    <form className="inquiry-form inquiry-form--full" noValidate onSubmit={handleSubmit}>
      <div className="inquiry-form__grid">
        <div className="inquiry-field"><label htmlFor={`${prefix}-name`}>Your name <span aria-hidden="true">*</span></label><input autoComplete="name" required {...fieldProps("name")} />{errors.name && <p className="inquiry-field__error" id={`${prefix}-name-error`}>{errors.name}</p>}</div>
        <div className="inquiry-field"><label htmlFor={`${prefix}-organization`}>{isQuote ? "Organization or facility" : "Organization (optional)"}{isQuote && <span aria-hidden="true"> *</span>}</label><input autoComplete="organization" required={isQuote} {...fieldProps("organization")} />{errors.organization && <p className="inquiry-field__error" id={`${prefix}-organization-error`}>{errors.organization}</p>}</div>
        <div className="inquiry-field"><label htmlFor={`${prefix}-email`}>Email address <span aria-hidden="true">*</span></label><input autoComplete="email" required type="email" {...fieldProps("email")} />{errors.email && <p className="inquiry-field__error" id={`${prefix}-email-error`}>{errors.email}</p>}</div>
        <div className="inquiry-field"><label htmlFor={`${prefix}-phone`}>Phone {isQuote ? <span aria-hidden="true">*</span> : <span>(optional)</span>}</label><input autoComplete="tel" required={isQuote} type="tel" {...fieldProps("phone")} />{errors.phone && <p className="inquiry-field__error" id={`${prefix}-phone-error`}>{errors.phone}</p>}</div>
        {isQuote ? <>
          <div className="inquiry-field"><label htmlFor={`${prefix}-product`}>Product or equipment of interest <span aria-hidden="true">*</span></label><input required {...fieldProps("product")} />{errors.product && <p className="inquiry-field__error" id={`${prefix}-product-error`}>{errors.product}</p>}</div>
          <div className="inquiry-field"><label htmlFor={`${prefix}-quantity`}>Quantity <span aria-hidden="true">*</span></label><input inputMode="numeric" required {...fieldProps("quantity")} />{errors.quantity && <p className="inquiry-field__error" id={`${prefix}-quantity-error`}>{errors.quantity}</p>}</div>
          <div className="inquiry-field inquiry-field--full"><label htmlFor={`${prefix}-requirements`}>Requirements and compatibility details</label><textarea {...fieldProps("requirements")} rows={3} /></div>
        </> : <>
          <div className="inquiry-field"><label htmlFor={`${prefix}-topic`}>Inquiry topic <span aria-hidden="true">*</span></label><select required {...fieldProps("topic")}><option value="">Select a topic</option><option>Products and specifications</option><option>Equipment procurement</option><option>Refurbished equipment</option><option>Parts and accessories</option><option>Services</option><option>Other inquiry</option></select>{errors.topic && <p className="inquiry-field__error" id={`${prefix}-topic-error`}>{errors.topic}</p>}</div>
          <div className="inquiry-field"><label htmlFor={`${prefix}-product`}>Product of interest (optional)</label><input {...fieldProps("product")} /></div>
        </>}
        <div className="inquiry-field inquiry-field--full"><label htmlFor={`${prefix}-message`}>{isQuote ? "Additional message" : "How can we help?"} <span aria-hidden="true">*</span></label><textarea required {...fieldProps("message")} rows={5} />{errors.message && <p className="inquiry-field__error" id={`${prefix}-message-error`}>{errors.message}</p>}</div>
      </div>
      <div className="inquiry-form__submit"><button className="button-primary" type="submit">Review request <ArrowRight aria-hidden="true" size={16} /></button><p>This frontend preview does not send or store your details.</p></div>
      <AnimatePresence initial={false}>{previewComplete && <motion.div animate={{ opacity: 1, y: 0 }} aria-live="polite" className="inquiry-preview-success" exit={{ opacity: 0, y: -6 }} initial={{ opacity: 0, y: 8 }} role="status" transition={{ duration: motionDuration.standard }}><CircleCheck aria-hidden="true" size={19} /><div><strong>Preview validated</strong><p>Your fields look complete. Nothing has been sent or saved. Verified MMS contact details will be needed to submit this inquiry.</p></div></motion.div>}</AnimatePresence>
    </form>
  );
}
