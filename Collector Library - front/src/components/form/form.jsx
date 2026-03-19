import { useState } from "react";
import styles from "./form.module.css";

const campos = {
  book: [
    { name: "title", placeholder: "Título" },
    { name: "author_id", placeholder: "Author ID" },
    { name: "genre", placeholder: "Género" },
    { name: "publication_year", placeholder: "Año publicación" },
    { name: "isbn", placeholder: "ISBN" },
    { name: "page_count", placeholder: "Páginas" }
  ],
  author: [
    { name: "first_name", placeholder: "Nombre" },
    { name: "last_name", placeholder: "Apellido" },
    { name: "birth_year", placeholder: "Año nacimiento" },
    { name: "nationality", placeholder: "Nacionalidad" }
  ]
};

function Form({ tipo }) {
  const [formData, setFormData] = useState({});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(tipo, formData);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Crear {tipo}</h2>

      {campos[tipo]?.map((campo) => (
        <input
          key={campo.name}
          name={campo.name}
          placeholder={campo.placeholder}
          onChange={handleChange}
          className={styles.input}
        />
      ))}

      <button type="submit" className={styles.button}>
        Guardar
      </button>
    </form>
  );
}

export default Form;