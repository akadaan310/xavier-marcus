"use client";

import { useEffect, useState, useCallback } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: false, email: false });

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
      // Reset after animation
      setIsSuccess(false);
      setFormData({ name: "", email: "" });
      setErrors({ name: false, email: false });
    }, 250);
  }, [onClose]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) handleClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, handleClose]);

  const validate = () => {
    const nameOk = formData.name.trim().length > 0;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    setErrors({ name: !nameOk, email: !emailOk });
    return nameOk && emailOk;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true);
      setTimeout(handleClose, 3500);
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      id="modal-overlay"
      className={`${isOpen ? "is-open" : ""} ${isClosing ? "is-closing" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div id="modal">
        <button
          className="modal-close"
          onClick={handleClose}
          aria-label="Close"
        >
          <svg viewBox="0 0 16 16">
            <line x1="2" y1="2" x2="14" y2="14" />
            <line x1="14" y1="2" x2="2" y2="14" />
          </svg>
        </button>

        <div className={`modal-form-body ${isSuccess ? "is-hidden" : ""}`}>
          <p className="modal-eyebrow">Let&apos;s Talk</p>
          <h2 className="modal-heading">Start The<br />Conversation</h2>
          <p className="modal-sub">
            Drop your name and email. Xavier will reach out within 24 hours to set up a no-pressure intro call.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="modal-field">
              <label className="modal-label" htmlFor="modal-name">Your Name</label>
              <input
                className={`modal-input ${errors.name ? "is-error" : ""}`}
                type="text"
                id="modal-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="First and last name"
                autoComplete="name"
              />
              <p className={`modal-error-msg ${errors.name ? "visible" : ""}`}>
                Please enter your name.
              </p>
            </div>

            <div className="modal-field">
              <label className="modal-label" htmlFor="modal-email">Email Address</label>
              <input
                className={`modal-input ${errors.email ? "is-error" : ""}`}
                type="email"
                id="modal-email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@email.com"
                autoComplete="email"
              />
              <p className={`modal-error-msg ${errors.email ? "visible" : ""}`}>
                Please enter a valid email address.
              </p>
            </div>

            <button
              className="btn btn-primary btn-large modal-submit"
              type="submit"
            >
              Send It
            </button>
          </form>

          <p className="modal-privacy">No spam. No sharing. Just a conversation.</p>
        </div>

        <div className={`modal-success ${isSuccess ? "visible" : ""}`} aria-live="polite">
          <div className="success-check">
            <svg viewBox="0 0 24 24">
              <polyline points="4 12 9 17 20 6" />
            </svg>
          </div>
          <p className="success-heading">You&apos;re In.</p>
          <p className="success-sub">
            Xavier will be in touch within 24 hours.<br />Check your inbox — and get ready to work.
          </p>
        </div>
      </div>
    </div>
  );
}
