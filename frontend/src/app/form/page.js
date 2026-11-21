"use client";

import { useState } from "react";
import Link from "next/link";
import Turnstile from "../../components/Turnstile";

export default function ContactFormPage() {
  const [department, setDepartment] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!captchaToken) {
      setSubmitError("Please complete the CAPTCHA verification.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/enquiries/contact.php`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            department,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            company: company.trim(),
            captchaToken,
            source: "contact-page",
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const validationErrors = Array.isArray(result.errors)
          ? result.errors
            .map((item) => item.message)
            .filter(Boolean)
            .join(" ")
          : "";

        throw new Error(
          validationErrors ||
          result.message ||
          `Request failed with status ${response.status}.`
        );
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setCaptchaToken("");
      setCaptchaResetKey((key) => key + 1);

      setSubmitError(
        error.message ||
        "Unable to submit your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="form-hero">
        <div className="wrap">
          <div className="eyebrow mono">Accurate Thermal Systems</div>
          <h1>Contact Us</h1>
          <p>
            Tell us about your application and an engineer will get back to you
            with the right thermal system for the job.
          </p>
        </div>
      </header>

      <section className="form-section">
        <div className="wrap form-grid">
          <div className="form-panel">
            {submitted ? (
              <div className="form-success">
                <span className="form-success-mark">✓</span>

                <h2>Thank you, {firstName}!</h2>

                <p>
                  Your request has been received. An Accurate Thermal Systems
                  engineer will contact you shortly at <b>{email}</b>.
                </p>

                <Link className="btn primary" href="/">
                  Back to Home →
                </Link>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="department">
                    Choose a Department{" "}
                    <span className="req">(Required)</span>
                  </label>

                  <select
                    id="department"
                    name="department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select a department
                    </option>

                    <option value="sales">Sales</option>

                    <option value="technical-support">
                      Technical Support
                    </option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="first-name">
                      Name <span className="req">(Required)</span>
                    </label>

                    <input
                      id="first-name"
                      name="firstName"
                      type="text"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      autoComplete="given-name"
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label
                      htmlFor="last-name"
                      className="last-name-label"
                    >
                      Last Name <span className="req">(Required)</span>
                    </label>

                    <input
                      id="last-name"
                      name="lastName"
                      type="text"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      autoComplete="family-name"
                      maxLength={100}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="email">
                    Email <span className="req">(Required)</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="phone">
                    Phone <span className="req">(Required)</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(000) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    maxLength={20}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="company">
                    Company or Organization{" "}
                    <span className="req">(Required)</span>
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Company name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    autoComplete="organization"
                    maxLength={150}
                    required
                  />
                </div>

                {submitError && (
                  <p className="form-error" role="alert">
                    {submitError}
                  </p>
                )}

                <Turnstile
                  onVerify={setCaptchaToken}
                  onExpire={() => setCaptchaToken("")}
                  onError={setSubmitError}
                  resetKey={captchaResetKey}
                />

                <button
                  type="submit"
                  className="btn primary form-submit"
                  disabled={isSubmitting || !captchaToken}
                >
                  {isSubmitting ? "Sending..." : "Submit →"}
                </button>
              </form>
            )}
          </div>

          <aside className="contact-info">
            <h3>How To Reach Us</h3>

            <div className="contact-block">
              <b>Main Address</b>

              <p>
                Accurate Thermal Systems
                <br />
                4104 Sylon Blvd.
                <br />
                Hainesport, NJ 08036 USA
              </p>
            </div>

            <div className="contact-block">
              <b>To Place an Order:</b>

              <p>
                Email:{" "}
                <a href="mailto:sales@accuthermal.com">
                  sales@accuthermal.com
                </a>
                <br />
                Phone: <a href="tel:6093263190">609-326-3190</a>
                <br />
                Fax: 862-229-0407
              </p>
            </div>

            <div className="contact-block">
              <b>Billing &amp; Shipping Address</b>

              <p>
                Accurate Thermal Systems
                <br />
                4104 Sylon Blvd.
                <br />
                Hainesport, NJ 08036 USA
              </p>
            </div>

            <div className="contact-map-card">
              <iframe
                className="contact-map-embed"
                title="Map showing Accurate Thermal Systems in Hainesport, New Jersey"
                src="https://www.google.com/maps?q=4104+Sylon+Blvd,+Hainesport,+NJ+08036&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              className="btn contact-map-btn"
              href="https://www.google.com/maps/dir/?api=1&destination=4104+Sylon+Blvd+Hainesport+NJ+08036"
              target="_blank"
              rel="noopener noreferrer"
            >
              Map &amp; Directions →
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
