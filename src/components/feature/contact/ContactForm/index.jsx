import { useState } from 'react';
import Button from '@components/common/Button';
import Field from '@components/common/Field';

function ContactForm({ config }) {
  const [formValues, setFormValues] = useState({
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormValues({ email: '', subject: '', message: '' });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md:col-span-5 flex flex-col gap-gutter-sm lg:gap-gutter-md"
    >
      <h2 className="font-headline text-headline-sm text-light-on-primary">
        {config.formTitle}
      </h2>

      {config.fields.map((field) => (
        <Field
          key={field.id}
          id={`contact-${field.id}`}
          name={field.name}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          rows={field.rows}
          required={field.required}
          value={formValues[field.name] || ''}
          onChange={handleChange}
        />
      ))}

      <Button
        type="submit"
        variant="blue"
        className="w-full py-gutter-xs lg:py-gutter-sm rounded-sm font-label text-label-md"
      >
        {config.submitLabel}
      </Button>

      {submitted && (
        <p
          role="status"
          className="font-body text-body-sm text-brand-gold"
        >
          Thank you! Your message has been prepared.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
