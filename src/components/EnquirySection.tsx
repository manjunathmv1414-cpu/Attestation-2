import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Lock,
  Clock,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  COUNTRY_DESTINATIONS,
  DOCUMENT_TYPES_BY_CATEGORY,
  ServiceCategoryId,
} from '../data/platformData';

export interface EnquiryPrefill {
  category?: ServiceCategoryId;
  documentType?: string;
  country?: string;
  nonce: number;
}

interface EnquirySectionProps {
  prefill: EnquiryPrefill;
}

interface FormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  documentCategory: ServiceCategoryId;
  documentType: string;
  destinationCountry: string;
  additionalRequirements: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  destinationCountry?: string;
}

const CATEGORY_LABELS: Record<ServiceCategoryId, string> = {
  educational: 'Educational Certificate Attestation',
  personal: 'Personal Certificate Attestation',
  commercial: 'Commercial Certificate Attestation',
  pcc: 'PCC Attestation & Verification',
};

export const EnquirySection: React.FC<EnquirySectionProps> = ({ prefill }) => {
  const prefersReducedMotion = useReducedMotion();

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobileNumber: '',
    email: '',
    documentCategory: 'educational',
    documentType: DOCUMENT_TYPES_BY_CATEGORY.educational[0],
    destinationCountry: 'UAE',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormValues | null>(null);

  // Sync incoming prefill selections from Services, Countries, or Guides
  useEffect(() => {
    if (prefill.nonce === 0) return;

    setSubmittedRef(null);
    setValues((prev) => {
      const nextCategory = prefill.category || prev.documentCategory;
      const availableTypes = DOCUMENT_TYPES_BY_CATEGORY[nextCategory];
      const matchedType =
        prefill.documentType && availableTypes.includes(prefill.documentType)
          ? prefill.documentType
          : prefill.documentType
          ? availableTypes.find((t) =>
              t.toLowerCase().includes(prefill.documentType!.toLowerCase().split(' ')[0])
            ) || availableTypes[0]
          : prefill.category
          ? availableTypes[0]
          : prev.documentType;

      return {
        ...prev,
        documentCategory: nextCategory,
        documentType: matchedType,
        destinationCountry: prefill.country || prev.destinationCountry,
      };
    });
  }, [prefill]);

  const handleCategoryChange = (category: ServiceCategoryId) => {
    setValues((prev) => ({
      ...prev,
      documentCategory: category,
      documentType: DOCUMENT_TYPES_BY_CATEGORY[category][0],
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = values.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number (with optional country code).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.destinationCountry.trim()) {
      nextErrors.destinationCountry = 'Please select your destination country.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const refNumber = `CD-${new Date().getFullYear()}-${String(
      Math.floor(10000 + Math.random() * 90000)
    )}`;
    setSubmittedRef(refNumber);
    setSubmittedSnapshot({ ...values });
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSnapshot(null);
    setValues((prev) => ({
      ...prev,
      fullName: '',
      mobileNumber: '',
      email: '',
      additionalRequirements: '',
    }));
  };

  const availableDocTypes = DOCUMENT_TYPES_BY_CATEGORY[values.documentCategory];

  return (
    <section
      id="enquiry"
      className="scroll-mt-20 bg-[#011627] text-[#fdfffc] py-20 lg:py-28 border-t border-[#fdfffc]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Consultation Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2ec4b6] mb-3">
              Document Assistance Enquiry Desk
            </p>
            <h2
              className="font-serif font-semibold text-[#fdfffc] leading-[1.12] tracking-[-0.015em] mb-5"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
            >
              Need Help With Your Document Attestation?
            </h2>
            <p className="text-base text-[#fdfffc]/78 leading-relaxed mb-9 max-w-[48ch]">
              Tell us your document type and destination country. Our team can guide you through the
              applicable attestation or apostille requirements.
            </p>

            {/* Structured What-To-Expect Safeguards */}
            <div className="space-y-5 pt-6 border-t border-[#fdfffc]/15">
              <div className="flex items-start gap-3.5">
                <FileCheck2
                  className="w-5 h-5 text-[#2ec4b6] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#fdfffc]">
                    Route &amp; Checklist Confirmation First
                  </h3>
                  <p className="text-xs sm:text-sm text-[#fdfffc]/68 mt-1 leading-relaxed">
                    Receive clarity on whether your destination requires MEA Apostille or Embassy
                    Attestation before sending any original document.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#ff9f1c] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#fdfffc]">
                    State &amp; Authority Guidance Across India
                  </h3>
                  <p className="text-xs sm:text-sm text-[#fdfffc]/68 mt-1 leading-relaxed">
                    Mention your issuing state or university in Additional Requirements for more
                    precise HRD, Home Department, or Chamber guidance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Lock className="w-5 h-5 text-[#2ec4b6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#fdfffc]">
                    Confidential Enquiry Handling
                  </h3>
                  <p className="text-xs sm:text-sm text-[#fdfffc]/68 mt-1 leading-relaxed">
                    Your contact and document details are used solely to review applicable
                    authentication procedures and assist with your request.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right High-Conversion Interactive Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#fdfffc] text-[#011627] p-6 sm:p-8 lg:p-10 border border-[#fdfffc]/20">
              <AnimatePresence mode="wait">
                {submittedRef && submittedSnapshot ? (
                  <motion.div
                    key="submitted"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="py-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#2ec4b6]/15 text-[#0e7a70] flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <p className="text-xs font-semibold text-[#0e7a70] tabular-nums mb-1.5">
                      Enquiry Reference: {submittedRef}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627] mb-3">
                      Your Document Enquiry Has Been Recorded
                    </h3>
                    <p className="text-sm sm:text-base text-[#011627]/74 leading-relaxed mb-6">
                      Thank you, <strong className="text-[#011627]">{submittedSnapshot.fullName}</strong>.
                      Our document assistance desk has received your requirement summary and will
                      prepare applicable attestation or apostille guidance for{' '}
                      <strong className="text-[#011627]">{submittedSnapshot.destinationCountry}</strong>.
                    </p>

                    <div className="rounded-lg bg-[#f4f7f8] border border-[#011627]/12 p-5 mb-7 space-y-2.5 text-sm">
                      <div className="flex flex-wrap justify-between gap-2 pb-2 border-b border-[#011627]/10">
                        <span className="text-[#011627]/60">Document Category</span>
                        <span className="font-semibold text-[#011627]">
                          {CATEGORY_LABELS[submittedSnapshot.documentCategory]}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 pb-2 border-b border-[#011627]/10">
                        <span className="text-[#011627]/60">Document Type</span>
                        <span className="font-semibold text-[#011627]">
                          {submittedSnapshot.documentType}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 pb-2 border-b border-[#011627]/10">
                        <span className="text-[#011627]/60">Destination Country</span>
                        <span className="font-semibold text-[#011627]">
                          {submittedSnapshot.destinationCountry}
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="text-[#011627]/60">Contact Email</span>
                        <span className="font-semibold text-[#011627]">
                          {submittedSnapshot.email}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#011627] border border-[#011627]/20 hover:bg-[#f4f7f8] rounded-md transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Another Document Enquiry</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="pb-4 border-b border-[#011627]/10">
                      <h3 className="font-serif text-2xl font-semibold text-[#011627]">
                        Request Requirement Guidance
                      </h3>
                      <p className="text-xs sm:text-sm text-[#011627]/62 mt-1">
                        Complete the fields below to receive applicable MEA Apostille or Embassy
                        Attestation steps.
                      </p>
                    </div>

                    {/* Row 1: Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-xs font-semibold text-[#011627] mb-1.5"
                      >
                        Full Name <span className="text-[#e71d36]">*</span>
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, fullName: e.target.value }));
                          if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                        }}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border ${
                          errors.fullName ? 'border-[#e71d36]' : 'border-[#011627]/20'
                        } text-[#011627] placeholder:text-[#011627]/40 focus:border-[#0e7a70] focus:outline-none`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#e71d36] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Row 2: Mobile Number & Email Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enquiry-mobile"
                          className="block text-xs font-semibold text-[#011627] mb-1.5"
                        >
                          Mobile Number <span className="text-[#e71d36]">*</span>
                        </label>
                        <input
                          id="enquiry-mobile"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={values.mobileNumber}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, mobileNumber: e.target.value }));
                            if (errors.mobileNumber)
                              setErrors((err) => ({ ...err, mobileNumber: undefined }));
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border ${
                            errors.mobileNumber ? 'border-[#e71d36]' : 'border-[#011627]/20'
                          } text-[#011627] placeholder:text-[#011627]/40 focus:border-[#0e7a70] focus:outline-none`}
                        />
                        {errors.mobileNumber && (
                          <p className="mt-1.5 text-xs text-[#e71d36] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.mobileNumber}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-xs font-semibold text-[#011627] mb-1.5"
                        >
                          Email Address <span className="text-[#e71d36]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, email: e.target.value }));
                            if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                          }}
                          placeholder="name@example.com"
                          className={`w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border ${
                            errors.email ? 'border-[#e71d36]' : 'border-[#011627]/20'
                          } text-[#011627] placeholder:text-[#011627]/40 focus:border-[#0e7a70] focus:outline-none`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#e71d36] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Document Category & Document Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enquiry-category"
                          className="block text-xs font-semibold text-[#011627] mb-1.5"
                        >
                          Document Category <span className="text-[#e71d36]">*</span>
                        </label>
                        <select
                          id="enquiry-category"
                          value={values.documentCategory}
                          onChange={(e) =>
                            handleCategoryChange(e.target.value as ServiceCategoryId)
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border border-[#011627]/20 text-[#011627] focus:border-[#0e7a70] focus:outline-none"
                        >
                          <option value="educational">Educational Certificate</option>
                          <option value="personal">Personal Certificate</option>
                          <option value="commercial">Commercial Document</option>
                          <option value="pcc">PCC Attestation &amp; Verification</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-doc-type"
                          className="block text-xs font-semibold text-[#011627] mb-1.5"
                        >
                          Document Type <span className="text-[#e71d36]">*</span>
                        </label>
                        <select
                          id="enquiry-doc-type"
                          value={values.documentType}
                          onChange={(e) =>
                            setValues((v) => ({ ...v, documentType: e.target.value }))
                          }
                          className="w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border border-[#011627]/20 text-[#011627] focus:border-[#0e7a70] focus:outline-none"
                        >
                          {availableDocTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 4: Destination Country */}
                    <div>
                      <label
                        htmlFor="enquiry-country"
                        className="block text-xs font-semibold text-[#011627] mb-1.5"
                      >
                        Destination Country <span className="text-[#e71d36]">*</span>
                      </label>
                      <select
                        id="enquiry-country"
                        value={values.destinationCountry}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, destinationCountry: e.target.value }));
                          if (errors.destinationCountry)
                            setErrors((err) => ({ ...err, destinationCountry: undefined }));
                        }}
                        className="w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border border-[#011627]/20 text-[#011627] focus:border-[#0e7a70] focus:outline-none"
                      >
                        {COUNTRY_DESTINATIONS.map((country) => (
                          <option key={country.id} value={country.name}>
                            {country.name} ({country.pathway})
                          </option>
                        ))}
                        <option value="Other Destination Country">
                          Other Destination Country (Specify below)
                        </option>
                      </select>
                    </div>

                    {/* Row 5: Additional Requirements */}
                    <div>
                      <label
                        htmlFor="enquiry-notes"
                        className="block text-xs font-semibold text-[#011627] mb-1.5"
                      >
                        Additional Requirements
                      </label>
                      <textarea
                        id="enquiry-notes"
                        rows={3}
                        value={values.additionalRequirements}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, additionalRequirements: e.target.value }))
                        }
                        placeholder="Share issuing state in India, number of documents, preferred timeline, or destination if not listed..."
                        className="w-full px-4 py-3 text-sm rounded-lg bg-[#fdfffc] border border-[#011627]/20 text-[#011627] placeholder:text-[#011627]/40 focus:border-[#0e7a70] focus:outline-none resize-y"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap"
                      >
                        <span>Submit Your Enquiry</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <p className="text-xs text-[#011627]/55">
                        No payment required to request requirement guidance.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
