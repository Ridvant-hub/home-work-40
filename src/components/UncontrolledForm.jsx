import { useRef, useState } from "react";
import "../App.css";

function UncontrolledForm() {
  const nameRef = useRef(null);
  const commentRef = useRef(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = nameRef.current?.value || "";
    const comment = commentRef.current?.value || "";

    setIsSubmitted(true);

    setTimeout(() => {
      alert(
        `Відправлено (Uncontrolled): 
Ім'я: ${name}
Коментар: ${comment}`
      );

      if (nameRef.current) nameRef.current.value = "";
      if (commentRef.current) commentRef.current.value = "";
      setIsSubmitted(false);
    }, 100);
  };

  return (
    <section>
      <h2>UncontrolledForm (неконтрольована форма)</h2>
      <p>
        Значення не зберігаються у <code>state</code>. Ми звертаємося до полів напряму через <code>ref</code>. 
        DOM сам керує значеннями полів форми.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            Ім&apos;я
            <input 
              type="text" 
              ref={nameRef} 
              placeholder="Введіть ваше ім'я"
              required
            />
          </label>
        </div>

        <div className="form-group">
          <label>
            Коментар
            <textarea
              ref={commentRef}
              rows={4}
              placeholder="Напишіть ваш коментар..."
              required
            />
          </label>
        </div>

        <button type="submit" disabled={isSubmitted}>
          {isSubmitted ? "Відправляється..." : "Відправити"}
        </button>
      </form>
    </section>
  );
}

export default UncontrolledForm;
