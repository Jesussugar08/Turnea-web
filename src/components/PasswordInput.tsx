import { forwardRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { es } from '../i18n/es';

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  /** Spacing around the field, such as a top margin. */
  wrapperClassName?: string;
}

/** A password field with a button to show or hide what was typed. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput({ id, className = 'input', wrapperClassName = '', ...rest }, ref) {
    const [visible, setVisible] = useState(false);

    return (
      <div className={`relative ${wrapperClassName}`}>
        <input
          ref={ref}
          id={id}
          type={visible ? 'text' : 'password'}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className={`${className} pr-24`}
          {...rest}
        />
        <button
          type="button"
          aria-controls={id}
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-0 min-w-20 cursor-pointer rounded-r-btn px-3.5 font-semibold text-primary underline-offset-4 hover:underline"
        >
          {visible ? es.common.hide : es.common.show}
          <span className="sr-only"> {es.common.passwordWord}</span>
        </button>
      </div>
    );
  },
);
