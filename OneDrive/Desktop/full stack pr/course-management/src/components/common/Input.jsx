import './Input.css';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  className = '',
  icon,
  rows
}) => {
  const inputProps = {
    type,
    name,
    value,
    onChange,
    placeholder,
    required,
    disabled,
    className: `input-field ${error ? 'input-error' : ''} ${icon ? 'has-icon' : ''} ${className}`
  };

  return (
    <div className={`input-wrapper ${error ? 'has-error' : ''}`}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="required-mark">*</span>}
        </label>
      )}
      <div className="input-container">
        {icon && <span className="input-icon">{icon}</span>}
        {type === 'textarea' ? (
          <textarea
            {...inputProps}
            id={name}
            rows={rows || 4}
          />
        ) : (
          <input
            {...inputProps}
            id={name}
          />
        )}
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Input;
