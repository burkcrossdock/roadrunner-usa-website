"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { site } from "@/config/site";
import { FileDropzone } from "@/components/file-dropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { cdlFileError, formSpecs, resumeFileError, validateForm } from "@/lib/forms";

const controlClass =
  "h-12 rounded-md border-input bg-white px-3.5 text-base text-ink shadow-none placeholder:text-muted-foreground md:text-base";

const idAccept =
  ".jpg,.jpeg,.png,.heic,.heif,.pdf,image/jpeg,image/png,image/heic,image/heif,application/pdf";

const resumeAccept =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function maskSsn(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

export function WarehouseForm() {
  const spec = formSpecs.warehouse;
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [website, setWebsite] = useState("");
  const [idFile, setIdFile] = useState<File | null>(null);
  const [resume, setResume] = useState<File | null>(null);

  function setValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateForm("warehouse", values);
    const idError = idFile
      ? cdlFileError(idFile)
      : "Add a copy of your driver's license or state ID.";
    const resumeError = resume ? resumeFileError(resume) : null;
    if (!result.ok || !idFile || idError || resumeError) {
      setErrors({
        ...(result.ok ? {} : result.errors),
        ...(idError ? { identification: idError } : {}),
        ...(resumeError ? { resume: resumeError } : {}),
      });
      setDone(false);
      return;
    }

    setPending(true);
    setErrors({});
    const body = new FormData();
    body.set("kind", "warehouse");
    body.set("fields", JSON.stringify(result.fields));
    body.set("website", website);
    body.set("identification", idFile, idFile.name);
    if (resume) body.set("resume", resume, resume.name);

    try {
      const response = await fetch("/api/inquiries", { method: "POST", body });
      const payload = (await response.json()) as {
        ok?: boolean;
        errors?: Record<string, string>;
      };
      if (!response.ok || !payload.ok) {
        setErrors(payload.errors ?? { form: "Send the form again in a moment." });
        return;
      }
      setDone(true);
    } catch {
      setErrors({
        form: `The form did not send. Call ${site.phone} or email ${site.email}.`,
      });
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-paper p-6 md:p-8" role="status">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-signal text-white">
          <Check aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight">{spec.title}</h2>
        <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">{spec.success}</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 bg-white px-4"
          onClick={() => {
            setDone(false);
            setValues({});
            setIdFile(null);
            setResume(null);
          }}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-2xl border border-line bg-paper p-6 md:p-8"
    >
      <h2 className="text-2xl font-extrabold tracking-tight">{spec.title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{spec.lede}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField
          name="name"
          label="Full name"
          required
          autoComplete="name"
          placeholder="Your name"
          value={values.name ?? ""}
          error={errors.name}
          onChange={setValue}
        />
        <TextField
          name="phone"
          label="Phone"
          required
          type="tel"
          autoComplete="tel"
          placeholder="(555) 010-0142"
          value={values.phone ?? ""}
          error={errors.phone}
          onChange={setValue}
        />
        <TextField
          name="email"
          label="Email"
          required
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={values.email ?? ""}
          error={errors.email}
          wide
          onChange={setValue}
        />
        <TextField
          name="cityState"
          label="City and state"
          required
          autoComplete="off"
          placeholder="City, ST"
          value={values.cityState ?? ""}
          error={errors.cityState}
          onChange={setValue}
        />
        <YesNo
          name="eighteen"
          label="Are you 18 or older?"
          value={values.eighteen ?? ""}
          error={errors.eighteen}
          onChange={setValue}
        />
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="warehouse-ssn">
            Social Security number
            <span className="text-signal" aria-hidden>
              *
            </span>
          </Label>
          <Input
            id="warehouse-ssn"
            name="ssn"
            inputMode="numeric"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="###-##-####"
            maxLength={11}
            value={values.ssn ?? ""}
            aria-invalid={Boolean(errors.ssn)}
            aria-describedby={errors.ssn ? "warehouse-ssn-error" : undefined}
            className={controlClass}
            onChange={(event) => setValue("ssn", maskSsn(event.target.value))}
          />
          {errors.ssn ? (
            <p id="warehouse-ssn-error" className="text-sm text-signal">
              {errors.ssn}
            </p>
          ) : null}
        </div>
        <TextField
          name="experienceYears"
          label="Years of warehouse experience"
          type="number"
          inputMode="numeric"
          placeholder="0"
          value={values.experienceYears ?? ""}
          error={errors.experienceYears}
          optional
          onChange={setValue}
        />
        <YesNo
          name="forklift"
          label="Forklift certified?"
          value={values.forklift ?? ""}
          error={errors.forklift}
          onChange={setValue}
        />
        <YesNo
          name="lift"
          label="Able to lift 50 lbs?"
          value={values.lift ?? ""}
          error={errors.lift}
          onChange={setValue}
        />
        <TextField
          name="startDate"
          label="Availability or start date"
          type="date"
          value={values.startDate ?? ""}
          error={errors.startDate}
          optional
          onChange={setValue}
        />
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="warehouse-experience">
            Warehouse experience
            <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="warehouse-experience"
            name="experience"
            value={values.experience ?? ""}
            placeholder="The warehouse work you have done."
            maxLength={4000}
            aria-invalid={Boolean(errors.experience)}
            className="min-h-32 rounded-md border-input bg-white px-3.5 py-3 text-base text-ink md:text-base"
            onChange={(event) => setValue("experience", event.target.value)}
          />
          {errors.experience ? <p className="text-sm text-signal">{errors.experience}</p> : null}
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="warehouse-notes">
            Anything else
            <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="warehouse-notes"
            name="notes"
            value={values.notes ?? ""}
            placeholder="Anything else you want the office to know."
            maxLength={4000}
            aria-invalid={Boolean(errors.notes)}
            className="min-h-28 rounded-md border-input bg-white px-3.5 py-3 text-base text-ink md:text-base"
            onChange={(event) => setValue("notes", event.target.value)}
          />
          {errors.notes ? <p className="text-sm text-signal">{errors.notes}</p> : null}
        </div>
      </div>

      <FileDropzone
        id="warehouse-id"
        name="identification"
        label="Copy of your driver's license or state ID"
        hint="Click to upload your ID · Max 25MB"
        accept={idAccept}
        required
        file={idFile}
        error={errors.identification}
        onFile={(file) => {
          const message = cdlFileError(file);
          if (message) {
            setErrors((current) => ({ ...current, identification: message }));
            return;
          }
          setIdFile(file);
          setErrors((current) => {
            const next = { ...current };
            delete next.identification;
            return next;
          });
        }}
        onClear={() => setIdFile(null)}
      />
      <FileDropzone
        id="warehouse-resume"
        name="resume"
        label="Resume"
        hint="Click to upload your resume · Max 25MB"
        accept={resumeAccept}
        file={resume}
        error={errors.resume}
        onFile={(file) => {
          const message = resumeFileError(file);
          if (message) {
            setErrors((current) => ({ ...current, resume: message }));
            return;
          }
          setResume(file);
          setErrors((current) => {
            const next = { ...current };
            delete next.resume;
            return next;
          });
        }}
        onClear={() => setResume(null)}
      />

      {errors.form ? (
        <p className="mt-4 rounded-md border border-signal/30 bg-accent px-3 py-2 text-sm text-ink" role="alert">
          {errors.form}
        </p>
      ) : null}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="warehouse-website">Website</label>
        <input
          id="warehouse-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending} className="h-12 px-6 text-base font-semibold">
          {pending ? "Sending…" : spec.submit}
        </Button>
        <p className="text-sm text-muted-foreground">Goes to the office at {site.email}.</p>
      </div>
    </form>
  );
}

function TextField({
  name,
  label,
  value,
  error,
  onChange,
  required = false,
  optional = false,
  wide = false,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
  required?: boolean;
  optional?: boolean;
  wide?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email";
}) {
  const id = `warehouse-${name}`;
  return (
    <div className={cn("grid gap-2", wide && "sm:col-span-2")}>
      <Label htmlFor={id}>
        {label}
        {required ? (
          <span className="text-signal" aria-hidden>
            *
          </span>
        ) : optional ? (
          <span className="font-normal text-muted-foreground">(optional)</span>
        ) : null}
      </Label>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={type === "number" ? 0 : undefined}
        max={type === "number" ? 60 : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function YesNo({
  name,
  label,
  value,
  error,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="flex items-center gap-2 text-sm leading-none font-medium">
        {label}
        <span className="text-signal" aria-hidden>
          *
        </span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {["Yes", "No"].map((option) => (
          <label
            key={option}
            className={cn(
              "inline-flex h-12 min-w-24 cursor-pointer items-center gap-2 rounded-md border bg-white px-4 text-sm font-medium",
              value === option ? "border-signal text-ink" : "border-line text-ink/80",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              className="accent-[#e10600]"
              onChange={() => onChange(name, option)}
            />
            {option}
          </label>
        ))}
      </div>
      {error ? <p className="text-sm text-signal">{error}</p> : null}
    </fieldset>
  );
}
