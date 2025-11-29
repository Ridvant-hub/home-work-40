import { useState } from "react";
import "../App.css";

function ControlledForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    isSubscribed: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
    setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    
    setTimeout(() => {
      alert(
        `Відправлено (Controlled): 
Ім'я: ${formData.name}
Email: ${formData.email}
Підписка: ${formData.isSubscribed ? "так" : "ні"}`
      );
      setIsSubmitted(false);
    }, 100);
  };

  return (
    <section>
      <h2>ControlledForm (контрольована форма)</h2>
      <p>
        Усі значення форми зберігаються у <code>state</code> компонента. React повністю контролює значення полів через <code>value</code> та <code>onChange</code>.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            Ім&apos;я
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Введіть ваше ім'я"
              required
            />
          </label>
        </div>

        <div className="form-group">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              required
            />
          </label>
        </div>

        <div className="form-group">
          <div className="checkbox-group">
            <input
              type="checkbox"
              name="isSubscribed"
              id="isSubscribed"
              checked={formData.isSubscribed}
              onChange={handleChange}
            />
            <label htmlFor="isSubscribed">
              Підписатися на новини та оновлення
            </label>
          </div>
        </div>

        <button type="submit" disabled={isSubmitted}>
          {isSubmitted ? "Відправляється..." : "Відправити"}
        </button>
      </form>
    </section>
  );
}

export default ControlledForm;
