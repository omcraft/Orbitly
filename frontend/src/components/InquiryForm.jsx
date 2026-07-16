import React from 'react';
import Icon from './ui/Icon';
import { useInquiryForm } from '../hooks/useInquiryForm';
import { COUNTRIES, INDUSTRIES, COMPANY_SIZES } from '../data/content';

function Field({ label, name, error, touched, children }) {
  const showError = Boolean(touched?.[name] && error?.[name]);
  return (
    <div className={`field ${showError ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {showError && (
        <span className="field-error" role="alert">
          {error[name]}
        </span>
      )}
    </div>
  );
}

export default function InquiryForm() {
  const { values, errors, touched, status, serverMessage, handleChange, handleBlur, handleSubmit } =
    useInquiryForm();

  const isSubmitting = status === 'submitting';

  return (
    <section className="section inquiry-section" id="contact">
      <div className="container">
        <div className="grid inquiry-grid">
          <div className="inquiry-aside">
            <span className="eyebrow">Contact sales</span>
            <h2>Tell us about your team, we'll take it from there</h2>
            <p>
              Share a few details about your company and what you're hoping to solve. A member of
              our sales team will follow up within one business day with next steps and a tailored
              demo.
            </p>
            <ul className="inquiry-points">
              <li>
                <Icon name="check" size={18} />
                Response within one business day
              </li>
              <li>
                <Icon name="check" size={18} />
                No obligation, no spam — ever
              </li>
              <li>
                <Icon name="check" size={18} />
                Guided setup included on every plan
              </li>
            </ul>
          </div>

          <div className="card form-card">
            {status === 'success' && serverMessage && (
              <div className="form-banner success" role="status">
                <Icon name="check" size={18} />
                {serverMessage}
              </div>
            )}
            {status === 'error' && serverMessage && (
              <div className="form-banner error" role="alert">
                <Icon name="close" size={18} />
                {serverMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <Field label="Full name" name="fullName" error={errors} touched={touched}>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Jane Doe"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="name"
                  />
                </Field>
                <Field label="Company name" name="companyName" error={errors} touched={touched}>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Acme Inc."
                    value={values.companyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="organization"
                  />
                </Field>
              </div>

              <div className="form-row">
                <Field label="Email address" name="email" error={errors} touched={touched}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@acme.com"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="email"
                  />
                </Field>
                <Field label="Phone number" name="phone" error={errors} touched={touched}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="tel"
                  />
                </Field>
              </div>

              <div className="form-row">
                <Field label="Country" name="country" error={errors} touched={touched}>
                  <select
                    id="country"
                    name="country"
                    value={values.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Industry" name="industry" error={errors} touched={touched}>
                  <select
                    id="industry"
                    name="industry"
                    value={values.industry}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Company size" name="companySize" error={errors} touched={touched}>
                <select
                  id="companySize"
                  name="companySize"
                  value={values.companySize}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">Select company size</option>
                  {COMPANY_SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s} employees
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Message" name="message" error={errors} touched={touched}>
                <textarea
                  id="message"
                  name="message"
                  placeholder="What are you hoping to solve with a CRM?"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Field>

              <button type="submit" className="btn btn-accent btn-block" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Submit inquiry'}
              </button>
              <p className="form-meta">
                By submitting, you agree to be contacted about Orbitly. We never share your
                information with third parties.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
