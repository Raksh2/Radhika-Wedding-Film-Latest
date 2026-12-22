import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { eventTypes } from "../data/websiteContent";
import { InquiryError, submitInquiry } from "../services/inquiryService";
import type { InquiryPayload } from "../services/inquiryService";

type Errors = Partial<Record<keyof InquiryPayload, string>>;
type Status = "idle" | "sending" | "success" | "error";

const emptyForm: InquiryPayload = {
  fullName: "",
  email: "",
  mobile: "",
  eventType: "",
  eventDate: "",
  eventLocation: "",
  message: "",
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const mobileRe = /^(\+91|91|0)?[6-9]\d{9}$/;

function validate(v: InquiryPayload): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!mobileRe.test(v.mobile.replace(/[\s-]/g, ""))) e.mobile = "Please enter a valid 10-digit mobile number.";
  if (!v.eventType) e.eventType = "Please choose an event type.";
  if (!v.eventDate) e.eventDate = "Please choose the event date.";
  if (v.eventLocation.trim().length < 2) e.eventLocation = "Please enter the event location.";
  if (v.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

const inputClass =
  "w-full border-0 border-b border-white/30 bg-transparent px-0 py-3 text-base text-white [color-scheme:dark] placeholder:text-white/40 transition-colors focus:border-white focus:outline-none focus:ring-0";

const eventSelectClass =
  `${inputClass} cursor-pointer [&>option]:bg-[#1c1b1a] [&>option]:text-white [&>option:checked]:bg-[#4b4f4a] [&>option:checked]:text-white`;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[0.68rem] uppercase text-white/60" style={{ letterSpacing: "0.28em" }}>
        {label} <span aria-hidden="true">*</span>
      </label>
      {children}
      <p id={`${id}-error`} role="alert" className="mt-1 min-h-[1.25rem] text-sm text-[#ffb4a8]">
        {error}
      </p>
    </div>
  );
}

/** Enquiry form with client-side validation and real email delivery. */
export default function InquiryForm() {
  const [values, setValues] = useState<InquiryPayload>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [trap, setTrap] = useState(""); // invisible spam trap (see below)
  const sending = useRef(false); // blocks a second submission while one is in progress
  const today = new Date().toISOString().split("T")[0];

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof InquiryPayload]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status === "success" || status === "error") setStatus("idle"); // never interrupt "Sending..."
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending.current) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setErrorText("Please correct the highlighted fields and try again.");
      setStatus("error");
      return;
    }
    // Invisible spam trap: real visitors never see this field, bots fill it in. Nothing is sent.
    if (trap.trim() !== "") {
      setStatus("success");
      setValues(emptyForm);
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      await submitInquiry(values); // resolves only after the email service confirms
      setStatus("success");
      setValues(emptyForm); // fields are cleared only after a confirmed send
    } catch (err) {
      // details stay in the form so the visitor can simply try again
      setErrorText(err instanceof InquiryError ? err.message : "Something went wrong while sending your enquiry. Please try again.");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  };

  const props = (name: keyof InquiryPayload) => ({
    id: name,
    name,
    value: values[name],
    onChange,
    className: inputClass,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `${name}-error`,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-10">
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="hp_contact_ref" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>
      <Field id="fullName" label="Full Name" error={errors.fullName}><input type="text" autoComplete="name" {...props("fullName")} /></Field>
      <Field id="email" label="Email Address" error={errors.email}><input type="email" autoComplete="email" {...props("email")} /></Field>
      <Field id="mobile" label="Mobile Number" error={errors.mobile}><input type="tel" autoComplete="tel" inputMode="tel" {...props("mobile")} /></Field>
      <Field id="eventType" label="Event Type" error={errors.eventType}>
        <select {...props("eventType")} className={eventSelectClass}>
          <option value="" style={{ backgroundColor: "#f4f2ee", color: "#1c1b1a" }}>Select an event</option>
          {eventTypes.map((t) => (
            <option key={t} value={t} style={{ backgroundColor: "#1c1b1a", color: "#ffffff" }}>{t}</option>
          ))}
        </select>
      </Field>
      <Field id="eventDate" label="Event Date" error={errors.eventDate}><input type="date" min={today} {...props("eventDate")} /></Field>
      <Field id="eventLocation" label="Event Location" error={errors.eventLocation}><input type="text" {...props("eventLocation")} /></Field>
      <Field id="message" label="Message" error={errors.message}><textarea rows={4} {...props("message")} /></Field>

      <div>
        <button type="submit" disabled={status === "sending"} className="btn-light disabled:opacity-50">
          {status === "sending" ? "Sending..." : "Send Inquiry"}
        </button>
        <div aria-live="polite" className="mt-6">
          {status === "success" && <p className="border border-white/25 bg-white/10 px-5 py-4 text-sm text-white">Thank you. Your enquiry has been sent successfully. We will get back to you soon.</p>}
          {status === "error" && <p className="border border-[#a4372b]/40 bg-[#fbeeec] px-5 py-4 text-sm text-[#ffb4a8]">{errorText}</p>}
        </div>
      </div>
    </form>
  );
}
