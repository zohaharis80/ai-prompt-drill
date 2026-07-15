import { useState } from "react";

const BIO_MAX_LENGTH = 200;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues = { name: "", email: "", bio: "" };
const initialTouched = { name: false, email: false, bio: false };

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (values.bio.length > BIO_MAX_LENGTH) {
    errors.bio = `Bio must be ${BIO_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
}

export default function ProfileForm({ onSave }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, bio: true });

    if (!isValid) return;

    setSubmitted(true);
    onSave?.(values);
  };

  const handleReset = () => {
    setValues(initialValues);
    setTouched(initialTouched);
    setSubmitted(false);
  };

  const showError = (field) => touched[field] && errors[field];

  return (
    <form onSubmit={handleSubmit} noValidate style={styles.form}>
      <h1 style={styles.title}>Profile settings</h1>

      <div style={styles.field}>
        <label htmlFor="name" style={styles.label}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          aria-invalid={showError("name") ? "true" : "false"}
          aria-describedby={showError("name") ? "name-error" : undefined}
          style={{
            ...styles.input,
            ...(showError("name") ? styles.inputInvalid : {}),
          }}
        />
        {showError("name") && (
          <span id="name-error" role="alert" style={styles.error}>
            {errors.name}
          </span>
        )}
      </div>

      <div style={styles.field}>
        <label htmlFor="email" style={styles.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          aria-invalid={showError("email") ? "true" : "false"}
          aria-describedby={showError("email") ? "email-error" : undefined}
          style={{
            ...styles.input,
            ...(showError("email") ? styles.inputInvalid : {}),
          }}
        />
        {showError("email") && (
          <span id="email-error" role="alert" style={styles.error}>
            {errors.email}
          </span>
        )}
      </div>

      <div style={styles.field}>
        <label htmlFor="bio" style={styles.label}>
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          value={values.bio}
          onChange={handleChange("bio")}
          onBlur={handleBlur("bio")}
          aria-invalid={showError("bio") ? "true" : "false"}
          aria-describedby={
            [showError("bio") ? "bio-error" : null, "bio-count"]
              .filter(Boolean)
              .join(" ") || undefined
          }
          style={{
            ...styles.textarea,
            ...(showError("bio") ? styles.inputInvalid : {}),
          }}
        />
        <div style={styles.meta}>
          {showError("bio") && (
            <span id="bio-error" role="alert" style={styles.error}>
              {errors.bio}
            </span>
          )}
          <span id="bio-count" aria-live="polite" style={styles.count}>
            {values.bio.length}/{BIO_MAX_LENGTH}
          </span>
        </div>
      </div>

      <div style={styles.actions}>
        <button
          type="submit"
          disabled={!isValid}
          aria-disabled={!isValid}
          style={{
            ...styles.submit,
            ...(!isValid ? styles.submitDisabled : {}),
          }}
        >
          Save changes
        </button>
        <button type="button" onClick={handleReset} style={styles.reset}>
          Reset
        </button>
      </div>

      <div aria-live="polite" style={styles.visuallyHidden}>
        {submitted && "Profile saved."}
      </div>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: "28rem",
    margin: "0 auto",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
    fontFamily: "system-ui, sans-serif",
    color: "#1a1a1a",
  },
  title: {
    fontSize: "1.375rem",
    fontWeight: 600,
    margin: "0 0 0.5rem",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  input: {
    font: "inherit",
    padding: "0.5rem 0.65rem",
    border: "1px solid #b8b8b8",
    borderRadius: "6px",
    background: "#fff",
    color: "inherit",
  },
  textarea: {
    font: "inherit",
    padding: "0.5rem 0.65rem",
    border: "1px solid #b8b8b8",
    borderRadius: "6px",
    background: "#fff",
    color: "inherit",
    resize: "vertical",
  },
  inputInvalid: {
    borderColor: "#c92a2a",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: "0.5rem",
    fontSize: "0.8rem",
  },
  error: {
    color: "#c92a2a",
    fontSize: "0.8rem",
  },
  count: {
    color: "#6b6b6b",
    marginLeft: "auto",
  },
  actions: {
    display: "flex",
    gap: "0.75rem",
  },
  submit: {
    font: "inherit",
    fontWeight: 600,
    padding: "0.55rem 1.25rem",
    border: "none",
    borderRadius: "6px",
    background: "#2f6fed",
    color: "#fff",
    cursor: "pointer",
  },
  submitDisabled: {
    background: "#a9bde8",
    cursor: "not-allowed",
  },
  reset: {
    font: "inherit",
    fontWeight: 600,
    padding: "0.55rem 1.25rem",
    border: "1px solid #b8b8b8",
    borderRadius: "6px",
    background: "#fff",
    color: "#1a1a1a",
    cursor: "pointer",
  },
  visuallyHidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
  },
};
