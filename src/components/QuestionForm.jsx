import { useState } from "react";
import { motion } from "framer-motion";
import Field from "./Field";
import FormStatus from "./FormStatus";
import { useWeb3Forms } from "../hooks/useWeb3Forms";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function QuestionForm() {
  const [form, setForm] = useState(EMPTY);
  const { status, error, submit, reset } = useWeb3Forms(
    import.meta.env.VITE_WEB3FORMS_QUESTION_KEY
  );

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    submit({
      subject: `[Question] ${form.subject}`,
      from_name: form.name,
      ...form,
    });
  };

  const handleReset = () => {
    setForm(EMPTY);
    reset();
  };

  if (status === "success") {
    return (
      <FormStatus
        status={status}
        error={error}
        onReset={handleReset}
        successText="Nous revenons vers vous par e-mail très vite."
      />
    );
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Nom"
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Votre nom complet"
          autoComplete="name"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          placeholder="vous@exemple.com"
          autoComplete="email"
        />
      </div>
      <Field
        label="Sujet"
        name="subject"
        value={form.subject}
        onChange={onChange}
        placeholder="L'objet de votre question"
      />
      <Field
        label="Message"
        name="message"
        as="textarea"
        value={form.message}
        onChange={onChange}
        placeholder="Détaillez votre demande…"
        rows={5}
      />

      <FormStatus status={status} error={error} onReset={handleReset} />

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Envoi…" : "Envoyer ma question"}
      </button>
    </motion.form>
  );
}
