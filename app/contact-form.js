'use client';

import { useEffect, useState } from 'react';

export default function ContactForm() {
  const [ready, setReady] = useState(false);
  const [previewComplete, setPreviewComplete] = useState(false);

  useEffect(() => setReady(true), []);

  function previewMessage(event) {
    event.preventDefault();
    setPreviewComplete(true);
  }

  return (
    <form
      className="contact-form"
      method="post"
      aria-labelledby="contact-form-title"
      aria-describedby="contact-form-note"
      onSubmit={previewMessage}
      onChange={() => setPreviewComplete(false)}
    >
      <div className="contact-form-heading">
        <h3 id="contact-form-title">Send us a message</h3>
        <p id="contact-form-note">Preview form. Message delivery requires a connected contact address.</p>
      </div>

      <div className="contact-fields">
        <label>
          Name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label className="contact-field-wide">
          What can we help with?
          <span className="contact-select">
            <select name="topic" defaultValue="" required>
              <option value="" disabled>Choose a topic</option>
              <option value="product">Product question</option>
              <option value="order">Order inquiry</option>
              <option value="gifting">Gifting</option>
              <option value="other">Something else</option>
            </select>
          </span>
        </label>
        <label className="contact-field-wide">
          Message
          <textarea name="message" rows={5} maxLength={2000} required />
        </label>
      </div>

      <button className="primary-link contact-submit" type="submit" disabled={!ready}>Preview submission</button>
      <p className="contact-status" role="status">
        {previewComplete ? 'Preview complete. Connect a contact address to enable delivery.' : ''}
      </p>
    </form>
  );
}
