import {FormEvent, RefObject, useEffect, useRef, useState} from 'react';
import {AlertCircle, CheckCircle2, Loader2, Send} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {SERVICE_OPTIONS, ServiceOption} from '../data/portfolioData';

interface ContactFormProps {
  selectedService: ServiceOption | '';
  onServiceChange: (service: ServiceOption | '') => void;
  fullNameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  serviceRequired: ServiceOption | '';
  projectDescription: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | {status: 'idle'}
  | {status: 'submitting'}
  | {status: 'success'; message: string}
  | {status: 'error'; message: string};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({
  selectedService,
  onServiceChange,
  fullNameInputRef,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    companyName: '',
    serviceRequired: selectedService,
    projectDescription: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({status: 'idle'});

  const inFlightRef = useRef(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({...prev, serviceRequired: selectedService}));
      setErrors((prev) => ({...prev, serviceRequired: undefined}));
    }
  }, [selectedService]);

  const validate = (formValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const trimmedEmail = formValues.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formValues.serviceRequired) {
      nextErrors.serviceRequired = 'Please select the service you need.';
    }

    if (!formValues.projectDescription.trim()) {
      nextErrors.projectDescription = 'Please describe your project or technical issue.';
    } else if (formValues.projectDescription.trim().length < 15) {
      nextErrors.projectDescription =
        'Please include a brief summary of at least 15 characters.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (field === 'serviceRequired') {
      onServiceChange(value as ServiceOption | '');
    }
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (submission.status !== 'idle' && submission.status !== 'submitting') {
      setSubmission({status: 'idle'});
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (inFlightRef.current || submission.status === 'submitting') {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmission({
        status: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const endpoint = siteConfig.contact.formEndpoint.trim();
    if (!endpoint) {
      setSubmission({
        status: 'error',
        message:
          'Inquiry delivery is not configured yet. Please contact the website owner directly.',
      });
      return;
    }

    inFlightRef.current = true;
    setSubmission({status: 'submitting'});

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          companyName: values.companyName.trim() || undefined,
          serviceRequired: values.serviceRequired,
          projectDescription: values.projectDescription.trim(),
          source: 'Eurotas Portfolio Website',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || data?.ok === false) {
        throw new Error(
          data?.error ||
            'Unable to submit your inquiry right now. Please try again shortly.',
        );
      }

      setSubmission({
        status: 'success',
        message:
          'Your project inquiry has been received. Thank you for reaching out to Eurotas.',
      });
      setValues({
        fullName: '',
        email: '',
        companyName: '',
        serviceRequired: '',
        projectDescription: '',
      });
      onServiceChange('');
      setErrors({});
    } catch (err) {
      setSubmission({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit your inquiry right now. Please try again shortly.',
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const isSubmitting = submission.status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#D4AF37]/30 bg-[#07152E] p-6 sm:p-8 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.8)]"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
          >
            Full Name <span className="text-[#FFB000]">*</span>
          </label>
          <input
            ref={fullNameInputRef}
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            disabled={isSubmitting}
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-full-name' : undefined}
            placeholder="Your full name"
            className={`mt-2 block w-full rounded-lg border bg-[#0B2347]/70 px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#A7B5CA]/70 transition-colors focus:border-[#00BFFF] focus:outline-none focus:ring-2 focus:ring-[#FFB000] disabled:opacity-60 ${
              errors.fullName ? 'border-red-400' : 'border-[#00BFFF]/25'
            }`}
          />
          {errors.fullName && (
            <p id="error-full-name" className="mt-1.5 text-xs font-medium text-red-400">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
          >
            Email Address <span className="text-[#FFB000]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="you@company.com"
            className={`mt-2 block w-full rounded-lg border bg-[#0B2347]/70 px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#A7B5CA]/70 transition-colors focus:border-[#00BFFF] focus:outline-none focus:ring-2 focus:ring-[#FFB000] disabled:opacity-60 ${
              errors.email ? 'border-red-400' : 'border-[#00BFFF]/25'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-xs font-medium text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Company Name (Optional) */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
          >
            Company Name <span className="font-normal text-[#A7B5CA]">(Optional)</span>
          </label>
          <input
            id="contact-company"
            name="companyName"
            type="text"
            autoComplete="organization"
            disabled={isSubmitting}
            value={values.companyName}
            onChange={(e) => handleFieldChange('companyName', e.target.value)}
            placeholder="Company or project name"
            className="mt-2 block w-full rounded-lg border border-[#00BFFF]/25 bg-[#0B2347]/70 px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#A7B5CA]/70 transition-colors focus:border-[#00BFFF] focus:outline-none focus:ring-2 focus:ring-[#FFB000] disabled:opacity-60"
          />
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
          >
            Service Required <span className="text-[#FFB000]">*</span>
          </label>
          <select
            id="contact-service"
            name="serviceRequired"
            required
            disabled={isSubmitting}
            value={values.serviceRequired}
            onChange={(e) => handleFieldChange('serviceRequired', e.target.value)}
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={errors.serviceRequired ? 'error-service' : undefined}
            className={`mt-2 block w-full rounded-lg border bg-[#0B2347]/70 px-3.5 py-2.5 text-sm text-[#F5F7FA] transition-colors focus:border-[#00BFFF] focus:outline-none focus:ring-2 focus:ring-[#FFB000] disabled:opacity-60 ${
              errors.serviceRequired ? 'border-red-400' : 'border-[#00BFFF]/25'
            }`}
          >
            <option value="" className="bg-[#07152E] text-[#A7B5CA]">
              Select a service...
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#07152E] text-[#F5F7FA]">
                {option}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p id="error-service" className="mt-1.5 text-xs font-medium text-red-400">
              {errors.serviceRequired}
            </p>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label
          htmlFor="contact-description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
        >
          Project Description <span className="text-[#FFB000]">*</span>
        </label>
        <textarea
          id="contact-description"
          name="projectDescription"
          rows={5}
          required
          disabled={isSubmitting}
          value={values.projectDescription}
          onChange={(e) => handleFieldChange('projectDescription', e.target.value)}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? 'error-description' : undefined}
          placeholder="Describe the platform you are using (e.g., Lovable, Base44, Supabase), the database/auth issue or workflow goal, and what you need resolved."
          className={`mt-2 block w-full rounded-lg border bg-[#0B2347]/70 px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F7FA] placeholder:text-[#A7B5CA]/70 transition-colors focus:border-[#00BFFF] focus:outline-none focus:ring-2 focus:ring-[#FFB000] disabled:opacity-60 ${
            errors.projectDescription ? 'border-red-400' : 'border-[#00BFFF]/25'
          }`}
        />
        {errors.projectDescription && (
          <p id="error-description" className="mt-1.5 text-xs font-medium text-red-400">
            {errors.projectDescription}
          </p>
        )}
      </div>

      {/* Status Messages */}
      {submission.status === 'success' && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-lg border border-[#00BFFF]/45 bg-[#0B2347] p-4 text-sm text-[#F5F7FA]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00BFFF]" aria-hidden="true" />
          <p>{submission.message}</p>
        </div>
      )}

      {submission.status === 'error' && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-lg border border-red-400/50 bg-red-950/50 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
          <p>{submission.message}</p>
        </div>
      )}

      {/* Submit button */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FFB000] px-6 py-3 text-sm font-bold text-[#07152E] transition-colors duration-150 hover:bg-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07152E]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-[#07152E]" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Project Inquiry</span>
              <Send className="h-4 w-4 text-[#07152E]" aria-hidden="true" />
            </>
          )}
        </button>

        <span className="text-xs text-[#A7B5CA]">
          Required fields marked with *
        </span>
      </div>
    </form>
  );
}
