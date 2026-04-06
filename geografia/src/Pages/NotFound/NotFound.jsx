import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <div className={styles.container}>
      <h1>🌍 404</h1>
      <p>Você se perdeu no mapa!</p>

      <Link to="/">Voltar para Home</Link>
    </div>
  );
}

export default NotFound;