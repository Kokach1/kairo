"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertCircle, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { COUNTRY_CODES } from "@/content/data";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FieldShell({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = "",
}: FieldShellProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`k-field ${error ? "k-field--invalid" : ""} ${className}`}>
      <label htmlFor={id} className="k-field__label">
        <span>{label}</span>
        {required ? (
          <span className="k-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={hintId} className="k-field__hint">
          {hint}
        </p>
      ) : null}
      <div aria-live="polite" className="k-field__error-region">
        {error ? (
          <p id={errorId} className="k-field__error">
            <AlertCircle size={12} aria-hidden="true" className="k-field__error-icon" />
            <span>{error}</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}

interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
}

export const TextField = React.forwardRef<HTMLInputElement, TextInputProps>(
  function TextField({ id: idProp, label, required, hint, error, className = "", ...rest }, ref) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const describedBy = [
      hint && !error ? `${id}-hint` : "",
      error ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
        <input
          ref={ref}
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className="k-control"
          {...rest}
        />
      </FieldShell>
    );
  }
);

interface PhoneFieldProps {
  id?: string;
  label: string;
  required?: boolean;
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  phoneNumber: string;
  onPhoneNumberChange: (num: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: string;
}

export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(
  function PhoneField(
    {
      id: idProp,
      label,
      required,
      countryCode,
      onCountryCodeChange,
      phoneNumber,
      onPhoneNumberChange,
      onBlur,
      error,
      hint,
    },
    ref
  ) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const codeId = `${id}-code`;
    const describedBy = [
      hint && !error ? `${id}-hint` : "",
      error ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
        <div className={`k-phone-group ${error ? "k-phone-group--invalid" : ""}`}>
          <div className="k-phone-code-wrap">
            <label htmlFor={codeId} className="sr-only">
              Country code
            </label>
            <select
              id={codeId}
              value={countryCode}
              onChange={(e) => onCountryCodeChange(e.target.value)}
              className="k-control k-control--phone-code"
              autoComplete="tel-country-code"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" className="k-select-chevron k-select-chevron--sm" />
          </div>
          <input
            ref={ref}
            id={id}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required={required}
            value={phoneNumber}
            onChange={(e) => onPhoneNumberChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy || undefined}
            placeholder="98765 43210"
            className="k-control k-control--phone-number"
          />
        </div>
      </FieldShell>
    );
  }
);

interface SelectFieldProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  id?: string;
  label: string;
  options: readonly string[];
  emptyOptionLabel?: string;
  hint?: string;
  error?: string;
}

export const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(
  function SelectField(
    { id: idProp, label, required, options, emptyOptionLabel, hint, error, className = "", ...rest },
    ref
  ) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const describedBy = [
      hint && !error ? `${id}-hint` : "",
      error ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
        <div className="k-select-wrap">
          <select
            ref={ref}
            id={id}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy || undefined}
            className="k-control k-control--select"
            {...rest}
          >
            {emptyOptionLabel ? <option value="">{emptyOptionLabel}</option> : null}
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown size={20} aria-hidden="true" className="k-select-chevron" />
        </div>
      </FieldShell>
    );
  }
);

interface TextareaFieldProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
}

export const TextareaField = React.forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  function TextareaField({ id: idProp, label, required, hint, error, className = "", ...rest }, ref) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const describedBy = [
      hint && !error ? `${id}-hint` : "",
      error ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
        <textarea
          ref={ref}
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className="k-control k-control--textarea"
          {...rest}
        />
      </FieldShell>
    );
  }
);

interface CheckboxFieldProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onBlur?: () => void;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export const CheckboxField = React.forwardRef<HTMLInputElement, CheckboxFieldProps>(
  function CheckboxField({ id: idProp, checked, onChange, onBlur, required, error, children }, ref) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const errorId = error ? `${id}-error` : undefined;

    return (
      <div className={`k-checkbox-field ${error ? "k-field--invalid" : ""}`}>
        <label htmlFor={id} className="k-checkbox-label">
          <span className="k-checkbox-box-wrap">
            <input
              ref={ref}
              id={id}
              type="checkbox"
              checked={checked}
              required={required}
              onChange={(e) => onChange(e.target.checked)}
              onBlur={onBlur}
              aria-invalid={error ? true : undefined}
              aria-describedby={errorId}
              className="k-checkbox-input"
            />
            <span className={`k-checkbox-box ${checked ? "is-checked" : ""}`} aria-hidden="true">
              <Check size={14} strokeWidth={2.5} className="k-checkbox-tick" />
            </span>
          </span>
          <span className="k-checkbox-text">{children}</span>
        </label>
        <div aria-live="polite" className="k-field__error-region">
          {error ? (
            <p id={errorId} className="k-field__error">
              <AlertCircle size={12} aria-hidden="true" className="k-field__error-icon" />
              <span>{error}</span>
            </p>
          ) : null}
        </div>
      </div>
    );
  }
);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDateDisplay(d: Date): string {
  const day = String(d.getDate()).padStart(2, "0");
  const month = MONTHS[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function parseDateString(val: string): Date | null {
  const trimmed = val.trim();
  if (!trimmed) return null;
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

interface DateFieldProps {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  required?: boolean;
  hint?: string;
  error?: string;
}

export const DateField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  function DateField({ id: idProp, label, value, onChange, onBlur, required, hint, error }, ref) {
    const generatedId = useId();
    const id = idProp || generatedId;
    const [open, setOpen] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const today = useMemo(() => startOfToday(), []);

    const selectedDate = useMemo(() => parseDateString(value), [value]);
    const [viewYear, setViewYear] = useState(() => (selectedDate || today).getFullYear());
    const [viewMonth, setViewMonth] = useState(() => (selectedDate || today).getMonth());

    useEffect(() => {
      if (!open) return;
      const handleOutside = (e: MouseEvent) => {
        if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          inputRef.current?.focus();
        }
      };
      document.addEventListener("mousedown", handleOutside);
      document.addEventListener("keydown", handleKey);
      return () => {
        document.removeEventListener("mousedown", handleOutside);
        document.removeEventListener("keydown", handleKey);
      };
    }, [open]);

    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const prevMonth = () => {
      if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else {
        setViewMonth((m) => m - 1);
      }
    };

    const nextMonth = () => {
      if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth((m) => m + 1);
      }
    };

    const describedBy = [
      hint && !error ? `${id}-hint` : "",
      error ? `${id}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
        <div ref={wrapRef} className="k-date-wrap">
          <div className="k-date-input-row">
            <input
              ref={(node) => {
                inputRef.current = node;
                if (typeof ref === "function") ref(node);
                else if (ref) ref.current = node;
              }}
              id={id}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onClick={() => setOpen(true)}
              onBlur={onBlur}
              placeholder="DD MMM YYYY"
              required={required}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy || undefined}
              aria-expanded={open}
              className="k-control k-control--date"
            />
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={`Choose ${label}`}
              className="k-date-trigger"
            >
              <Calendar size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {open ? (
            <div className="k-date-popover" role="dialog" aria-label="Choose travel date">
              <div className="k-date-popover__header">
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label="Previous month"
                  className="k-date-nav-btn"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="k-date-month-label">
                  {MONTHS[viewMonth]} {viewYear}
                </span>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label="Next month"
                  className="k-date-nav-btn"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="k-date-weekdays" aria-hidden="true">
                {WEEKDAYS.map((wd) => (
                  <span key={wd} className="k-date-weekday">
                    {wd}
                  </span>
                ))}
              </div>

              <div className="k-date-grid">
                {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                  <span key={`empty-${idx}`} aria-hidden="true" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const dayNum = idx + 1;
                  const cellDate = new Date(viewYear, viewMonth, dayNum);
                  const isPast = cellDate < today;
                  const isToday = cellDate.getTime() === today.getTime();
                  const isSelected =
                    selectedDate !== null && cellDate.getTime() === selectedDate.getTime();

                  return (
                    <button
                      key={dayNum}
                      type="button"
                      disabled={isPast}
                      onClick={() => {
                        onChange(formatDateDisplay(cellDate));
                        setOpen(false);
                        inputRef.current?.focus();
                      }}
                      className={[
                        "k-date-day",
                        isPast ? "is-past" : "",
                        isToday ? "is-today" : "",
                        isSelected ? "is-selected" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      aria-label={formatDateDisplay(cellDate)}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>

              <div className="k-date-popover__footer">
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                    inputRef.current?.focus();
                  }}
                  className="k-date-action"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChange(formatDateDisplay(today));
                    setViewYear(today.getFullYear());
                    setViewMonth(today.getMonth());
                    setOpen(false);
                    inputRef.current?.focus();
                  }}
                  className="k-date-action"
                >
                  Today
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </FieldShell>
    );
  }
);
