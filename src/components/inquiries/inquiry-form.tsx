"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { contactInquirySchema, quoteInquirySchema } from "@/features/inquiries/schema";
import { motionDuration } from "@/features/motion/motion-tokens";

type FormFields = {
  name: string;
  organization: string;
  email: string;
  phone: string;
  topic: string;
  product: string;
  quantity: string;
  requirements: string;
  message: string;
};
type FormVariant = "contact" | "quote";
type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const emptyFields: FormFields = { name: "", organization: "", email: "", phone: "", topic: "", product: "", quantity: "", requirements: "", message: "" };
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function InquiryForm({ variant, initialProduct = "" }: { variant: FormVariant; initialProduct?: string }) {
  const [fields, setFields] = useState<FormFields>({ ...emptyFields, product: initialProduct });
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const widgetId = useRef<string | null>(null);
  const prefix = variant === "quote" ? "quote" : "contact";
  const isQuote = variant === "quote";
  const widgetContainer = useRef<HTMLDivElement>(null);
  const pendingTurnstile = useRef<((token: string) => void) | null>(null);
  const pendingTurnstileFailure = useRef<(() => void) | null>(null);
  const submissionKey = useRef("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function mountTurnstile() {
    if (!siteKey || !window.turnstile || !widgetContainer.current || widgetId.current) return;
    const id = window.turnstile.render(widgetContainer.current, {
      sitekey: siteKey,
      size: "invisible",
      action: "inquiry",
      callback: (token: string) => pendingTurnstile.current?.(token),
      "error-callback": () => pendingTurnstileFailure.current?.(),
      "expired-callback": () => pendingTurnstileFailure.current?.(),
      "timeout-callback": () => pendingTurnstileFailure.current?.(),
    });
    widgetId.current = id;
  }

  function getTurnstileToken() {
    if (!widgetId.current || !window.turnstile) return Promise.reject(new Error("Security verification is not ready. Please try again."));
    return new Promise<string>((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        pendingTurnstile.current = null;
        pendingTurnstileFailure.current = null;
        reject(new Error("Security verification took too long. Please try again."));
      }, 30_000);
      pendingTurnstile.current = (token) => {
        window.clearTimeout(timeout);
        pendingTurnstile.current = null;
        pendingTurnstileFailure.current = null;
        resolve(token);
      };
      pendingTurnstileFailure.current = () => {
        window.clearTimeout(timeout);
        pendingTurnstile.current = null;
        pendingTurnstileFailure.current = null;
        reject(new Error("Security verification failed. Please try again."));
      };
      window.turnstile!.execute(widgetId.current!);
    });
  }

  function updateField<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setStatus("idle");
    setFormError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const schema = isQuote ? quoteInquirySchema : contactInquirySchema;
    const sourcePath = window.location.pathname.slice(0, 200);
    const requestData = {
      ...fields,
      kind: variant,
      website: "",
      startedAt: startedAt.current,
      submissionKey: submissionKey.current || crypto.randomUUID(),
      turnstileToken: "pending",
      sourcePath,
    };
    const validation = schema.safeParse(requestData);
    if (!validation.success) {
      const nextErrors: Partial<Record<keyof FormFields, string>> = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof FormFields;
        if (field in fields && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("idle");
      document.getElementById(`${prefix}-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }

    if (!submissionKey.current) submissionKey.current = requestData.submissionKey;
    setErrors({});
    setStatus("submitting");
    try {
      const token = await getTurnstileToken();
      if (window.turnstile && widgetId.current) window.turnstile.reset(widgetId.current);
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...requestData, turnstileToken: token }),
      });
      const result: unknown = await response.json();
      if (typeof result !== "object" || result === null || !("ok" in result) || result.ok !== true) {
        const failure = result as { error?: unknown; errors?: unknown };
        if (failure.errors && typeof failure.errors === "object") {
          const nextErrors = failure.errors as Partial<Record<keyof FormFields, string>>;
          setErrors(nextErrors);
          document.getElementById(`${prefix}-${Object.keys(nextErrors)[0]}`)?.focus();
        }
        throw new Error(typeof failure.error === "string" ? failure.error : "We couldn’t send your request right now. Please try again.");
      }
      setFields({ ...emptyFields });
      setStatus("success");
      submissionKey.current = "";
      startedAt.current = Date.now();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We couldn’t send your request right now. Please try again.");
      setStatus("error");
    }
  }

  function fieldProps(name: keyof FormFields) {
    const id = `${prefix}-${name}`;
    return { id, name, value: fields[name], onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => updateField(name, event.target.value), "aria-invalid": Boolean(errors[name]) || undefined, "aria-describedby": errors[name] ? `${id}-error` : undefined };
  }

  return (
    <form className="inquiry-form inquiry-form--full" noValidate onSubmit={handleSubmit}>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={mountTurnstile} />}
      <div aria-hidden="true" className="inquiry-honeypot"><label htmlFor={`${prefix}-website`}>Leave this field blank</label><input autoComplete="off" id={`${prefix}-website`} name="website" tabIndex={-1} type="text" value="" readOnly /></div>
      <div aria-hidden="true" className="inquiry-turnstile" ref={widgetContainer} />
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
          <div className="inquiry-field"><label htmlFor={`${prefix}-product`}>Product of interest (optional)</label><input {...fieldProps("product")} />{errors.product && <p className="inquiry-field__error" id={`${prefix}-product-error`}>{errors.product}</p>}</div>
        </>}
        <div className="inquiry-field inquiry-field--full"><label htmlFor={`${prefix}-message`}>{isQuote ? "Additional message" : "How can we help?"} <span aria-hidden="true">*</span></label><textarea required {...fieldProps("message")} rows={5} />{errors.message && <p className="inquiry-field__error" id={`${prefix}-message-error`}>{errors.message}</p>}</div>
      </div>
      <div className="inquiry-form__submit"><button className="button-primary" disabled={status === "submitting"} type="submit">{status === "submitting" ? "Sending..." : "Send request"} <ArrowRight aria-hidden="true" size={16} /></button><p>Your information will be used to respond to this inquiry. <a href="/privacy">Privacy details</a>.</p></div>
      <AnimatePresence initial={false}>
        {status === "success" && <motion.div animate={{ opacity: 1, y: 0 }} aria-live="polite" className="inquiry-preview-success" exit={{ opacity: 0, y: -6 }} initial={{ opacity: 0, y: 8 }} role="status" transition={{ duration: motionDuration.standard }}><CircleCheck aria-hidden="true" size={19} /><div><strong>Request sent</strong><p>Thank you. We’ll reply as soon as possible.</p></div></motion.div>}
        {status === "error" && <motion.p animate={{ opacity: 1, y: 0 }} className="inquiry-form__error" exit={{ opacity: 0 }} initial={{ opacity: 0, y: 6 }} role="alert" transition={{ duration: motionDuration.standard }}>{formError}</motion.p>}
      </AnimatePresence>
    </form>
  );
}
