import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-soft py-24">
      <div className="container-x text-center">
        <p className="font-mono text-6xl font-medium text-brand">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page you opened doesn't exist or has moved. Go back home or contact our team.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-solid">Back to Home</Link>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
