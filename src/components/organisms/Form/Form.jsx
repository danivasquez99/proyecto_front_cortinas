import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Label from '../../atoms/Label/Label';

const Form = ({
  fields,
  initialData = {},
  onSubmit,
  onCancel,
  submitText = 'Guardar',
  cancelText = 'Cancelar',
}) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;
    const newValue = type === 'file' ? files[0] : value;

    setForm((prev) => ({
      ...prev,
      [name]: newValue
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      {fields.map(({ name, label, type = 'text', placeholder = '', icon }) => (
        <div className="mb-3" key={name}>
          <Label text={label} htmlFor={name} />

          {icon ? (
            <div className="input-group">
              <span className="input-group-text">
                <i className={`fa fa-${icon}`} aria-hidden="true"></i>
              </span>

              {type === 'textarea' ? (
                <textarea
                  id={name}
                  name={name}
                  className="form-control"
                  placeholder={placeholder}
                  value={form[name] || ''}
                  onChange={handleChange}
                />
              ) : type === 'file' ? (
                <input
                  id={name}
                  name={name}
                  type="file"
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <input
                  id={name}
                  name={name}
                  type={type}
                  className="form-control"
                  placeholder={placeholder}
                  value={form[name] || ''}
                  onChange={handleChange}
                />
              )}
            </div>
          ) : (
            type === 'textarea' ? (
              <textarea
                id={name}
                name={name}
                className="form-control"
                placeholder={placeholder}
                value={form[name] || ''}
                onChange={handleChange}
              />
            ) : type === 'file' ? (
              <input
                id={name}
                name={name}
                type="file"
                className="form-control"
                onChange={handleChange}
              />
            ) : (
              <input
                id={name}
                name={name}
                type={type}
                className="form-control"
                placeholder={placeholder}
                value={form[name] || ''}
                onChange={handleChange}
              />
            )
          )}
        </div>
      ))}

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-light">
          {submitText}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-dark" onClick={onCancel}>
            {cancelText}
          </button>
        )}
      </div>
    </form>
  );
};

Form.propTypes = {
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string,
      placeholder: PropTypes.string,
      icon: PropTypes.string,
    })
  ).isRequired,
  initialData: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  submitText: PropTypes.string,
  cancelText: PropTypes.string,
};

export default Form;
