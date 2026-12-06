import { cloneElement, isValidElement, type InputHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type FieldProps = {
  hint?: string;
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function Field({ children, error, hint, id, label }: FieldProps) {
  const messageId = `${id}-message`;
  const describedBy = hint || error ? messageId : undefined;
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ id?: string; invalid?: boolean; "aria-describedby"?: string }>, {
        id,
        "aria-describedby": describedBy,
        invalid: Boolean(error),
      })
    : children;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      {control}
      {(hint || error) && <p className={`field__message${error ? " field__message--error" : ""}`} id={messageId}>{error ?? hint}</p>}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export function Input({ className = "", invalid = false, ...props }: InputProps) {
  return <input aria-invalid={invalid || undefined} className={`input ${className}`.trim()} {...props} />;
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };

export function Textarea({ className = "", invalid = false, ...props }: TextareaProps) {
  return <textarea aria-invalid={invalid || undefined} className={`textarea ${className}`.trim()} {...props} />;
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean };

export function Select({ children, className = "", invalid = false, ...props }: SelectProps) {
  return (
    <span className="select-wrap">
      <select aria-invalid={invalid || undefined} className={`select ${className}`.trim()} {...props}>{children}</select>
      <ChevronDown aria-hidden="true" className="select-wrap__icon" size={16} />
    </span>
  );
}

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & { label: string; description?: string };

export function Checkbox({ description, id, label, ...props }: CheckboxProps) {
  return (
    <label className="checkbox" htmlFor={id}>
      <input id={id} type="checkbox" {...props} />
      <span className="checkbox__copy">
        <span>{label}</span>
        {description && <span className="checkbox__description">{description}</span>}
      </span>
    </label>
  );
}
