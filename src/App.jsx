import { useState } from "react";

function App() {
  const [texte, setTexte] = useState("");
  const [traduction, setTraduction] = useState("");

  async function traduire() {
    const response = await fetch(
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=en&dt=t&q=" +
        encodeURIComponent(texte)
    );

    const data = await response.json();

    setTraduction(data[0][0][0]);
  }

  return (
    <div style={styles.container}>
      <h1>Traducteur Français → Anglais 🌍</h1>

      <textarea
        placeholder="Entrez un texte en français..."
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        style={styles.textarea}
      />

      <button onClick={traduire} style={styles.button}>
        Traduire
      </button>

      <h2>Résultat :</h2>

      <p style={styles.resultat}>{traduction}</p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px",
    fontFamily: "Arial",
  },

  textarea: {
    width: "400px",
    height: "150px",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "20px",
  },

  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  resultat: {
    maxWidth: "500px",
    fontSize: "20px",
  },
};

export default App;