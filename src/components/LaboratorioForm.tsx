import { useForm, ValidationError } from "@formspree/react";

const FORMSPREE_ID = "xzegprak";

export function LaboratorioForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="form-success" role="status">
        <h2>¡Tripulante a bordo!</h2>
        <p>
          Recibimos tu inscripción. Te escribiremos pronto con los siguientes
          pasos.
        </p>
      </div>
    );
  }

  return (
    <form className="lab-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Nombre completo</label>
        <input id="name" type="text" name="name" autoComplete="name" required />
        <ValidationError prefix="Nombre" field="name" errors={state.errors} />
      </div>

      <div className="form-field">
        <label htmlFor="phone">Teléfono</label>
        <input id="phone" type="tel" name="phone" autoComplete="tel" required />
        <ValidationError
          prefix="Teléfono"
          field="phone"
          errors={state.errors}
        />
      </div>

      <div className="form-field">
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          required
        />
        <ValidationError prefix="Correo" field="email" errors={state.errors} />
      </div>

      <div className="form-field">
        <label htmlFor="age">Edad</label>
        <input
          id="age"
          type="number"
          name="age"
          min={10}
          max={18}
          inputMode="numeric"
          required
        />
        <ValidationError prefix="Edad" field="age" errors={state.errors} />
      </div>

      <ValidationError errors={state.errors} />

      <button type="submit" className="lab-submit" disabled={state.submitting}>
        {state.submitting ? "Zarpando…" : "Enviar inscripción"}
      </button>
    </form>
  );
}
