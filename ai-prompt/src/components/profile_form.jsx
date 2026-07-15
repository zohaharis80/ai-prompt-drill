import React, { useState } from "react";
import { User, Mail, Phone, AtSign, FileText, Check, AlertCircle } from "lucide-react";

const FIELD_LIMITS = {
  bio: 160,
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Name must be at least 2 characters.";
  }

  if (!values.username.trim()) {
    errors.username = "Choose a username.";
  } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(values.username)) {
    errors.username = "3–20 characters: letters, numbers, underscores only.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.phone && !/^\+?[0-9\s\-()]{7,15}$/.test(values.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (values.bio.length > FIELD_LIMITS.bio) {
    errors.bio = `Bio must be ${FIELD_LIMITS.bio} characters or fewer.`;
  }

  return errors;
}

const initialValues = {
  fullName: "",
  username: "",
  email: "",
  phone: "",
  bio: "",
};

export default function ProfileForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({
      fullName: true,
      username: true,
      email: true,
      phone: true,
      bio: true,
    });
    if (!isValid) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  }

  function handleReset() {
    setValues(initialValues);
    setTouched({});
    setSubmitted(false);
  }

  const fieldMeta = [
    {
      name: "fullName",
      label: "Full name",
      icon: User,
      type: "text",
      placeholder: "Jordan Rivera",
    },
    {
      name: "username",
      label: "Username",
      icon: AtSign,
      type: "text",
      placeholder: "jordan_r",
    },
    {
      name: "email",
      label: "Email",
      icon: Mail,
      type: "email",
      placeholder: "jordan@example.com",
    },
    {
      name: "phone",
      label: "Phone (optional)",
      icon: Phone,
      type: "tel",
      placeholder: "+1 555 123 4567",
    },
  ];

  if (submitted) {
    return (
      <div className="min-h-[520px] w-full flex items-center justify-center bg-[#F5F6F3] p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#DCDFD8] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2F5F4E]/10">
            <Check className="h-6 w-6 text-[#2F5F4E]" strokeWidth={2.5} />
          </div>
          <h2 className="font-serif text-2xl text-[#1F2420]">Profile saved</h2>
          <p className="mt-2 text-sm text-[#5B6058]">
            {values.fullName} · @{values.username}
          </p>
          <button
            onClick={handleReset}
            className="mt-6 w-full rounded-lg bg-[#1F2420] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#333a34]"
          >
            Edit again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[520px] w-full bg-[#F5F6F3] p-6 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#DCDFD8] bg-white shadow-sm">
        <div className="border-b border-[#EEF0EB] px-8 pt-7 pb-5">
          <h1 className="font-serif text-2xl text-[#1F2420]">Your profile</h1>
          <p className="mt-1 text-sm text-[#5B6058]">
            This is how others will see you.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-8 py-6 space-y-5">
          {fieldMeta.map(({ name, label, icon: Icon, type, placeholder }) => {
            const showError = touched[name] && errors[name];
            return (
              <div key={name}>
                <label
                  htmlFor={name}
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#5B6058]"
                >
                  {label}
                </label>
                <div className="relative">
                  <Icon
                    className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                      showError ? "text-[#B5443A]" : "text-[#9AA096]"
                    }`}
                  />
                  <input
                    id={name}
                    name={name}
                    type={type}
                    value={values[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    aria-invalid={Boolean(showError)}
                    aria-describedby={showError ? `${name}-error` : undefined}
                    className={`w-full rounded-lg border bg-[#FBFCFA] py-2.5 pl-9 pr-3 text-sm text-[#1F2420] outline-none transition-colors placeholder:text-[#B0B5AB] focus:bg-white focus:ring-2 ${
                      showError
                        ? "border-[#D98A82] focus:border-[#B5443A] focus:ring-[#B5443A]/15"
                        : "border-[#DCDFD8] focus:border-[#2F5F4E] focus:ring-[#2F5F4E]/15"
                    }`}
                  />
                </div>
                {showError && (
                  <p
                    id={`${name}-error`}
                    className="mt-1.5 flex items-center gap-1 text-xs text-[#B5443A]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          })}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="bio"
                className="block text-xs font-medium uppercase tracking-wide text-[#5B6058]"
              >
                Bio
              </label>
              <span
                className={`text-xs ${
                  values.bio.length > FIELD_LIMITS.bio
                    ? "text-[#B5443A]"
                    : "text-[#9AA096]"
                }`}
              >
                {values.bio.length}/{FIELD_LIMITS.bio}
              </span>
            </div>
            <div className="relative">
              <FileText className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#9AA096]" />
              <textarea
                id="bio"
                name="bio"
                rows={3}
                value={values.bio}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="A short line about what you do."
                aria-invalid={Boolean(touched.bio && errors.bio)}
                className={`w-full resize-none rounded-lg border bg-[#FBFCFA] py-2.5 pl-9 pr-3 text-sm text-[#1F2420] outline-none transition-colors placeholder:text-[#B0B5AB] focus:bg-white focus:ring-2 ${
                  touched.bio && errors.bio
                    ? "border-[#D98A82] focus:border-[#B5443A] focus:ring-[#B5443A]/15"
                    : "border-[#DCDFD8] focus:border-[#2F5F4E] focus:ring-[#2F5F4E]/15"
                }`}
              />
            </div>
            {touched.bio && errors.bio && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-[#B5443A]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.bio}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#1F2420] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#333a34] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Saving…" : "Save profile"}
          </button>
        </form>
      </div>
    </div>
  );
}
