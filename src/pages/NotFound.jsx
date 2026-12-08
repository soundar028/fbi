import { Link } from 'react-router-dom';
import { LogoOrbit } from '../components/UI.jsx';

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <div className="nf-visual"><LogoOrbit /></div>
        <h1>Page not found</h1>
        <p>The page you’re looking for doesn’t exist. Let’s get you back to the network.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
