import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a brief message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a bit more detail (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });
  };

  if (isSuccess) {
    return (
      <div className="success-message">
        <div className="success-icon">
          <CheckCircle size={32} />
        </div>
        <h3 className="success-title">Message Received</h3>
        <p className="success-subtitle">
          Thank you for reaching out. A partner from RookRaven Labs will contact you shortly to discuss your workflow automation or product idea.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="cta-button secondary"
          style={{ marginTop: '20px' }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="form-input"
          placeholder="e.g., Jane Doe"
          disabled={isSubmitting}
        />
        {errors.name && (
          <span className="form-error">
            <AlertCircle size={14} /> {errors.name}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
          placeholder="e.g., jane@company.com"
          disabled={isSubmitting}
        />
        {errors.email && (
          <span className="form-error">
            <AlertCircle size={14} /> {errors.email}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          How can we collaborate?
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="form-input"
          placeholder="Describe your workflow automation need, tech stack, or partnership idea..."
          disabled={isSubmitting}
        />
        {errors.message && (
          <span className="form-error">
            <AlertCircle size={14} /> {errors.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="cta-button submit-button"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            Sending Request...
            <span
              style={{
                width: '16px',
                height: '16px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: '#fff',
                borderRadius: '50%',
                animation: 'spin 0.6s linear infinite',
                display: 'inline-block',
                marginLeft: '8px'
              }}
            />
          </>
        ) : (
          <>
            Send Proposal <Send size={16} style={{ marginLeft: '6px' }} />
          </>
        )}
      </button>

      {/* Embedded Spinner Keyframes */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </form>
  );
};
