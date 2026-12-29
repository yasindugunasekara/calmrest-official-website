import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap max-w-[46rem] py-28">
      <h1 className="display">This page isn’t here</h1>
      <p className="lead mt-6">The link may be old or mistyped. The rooms and the map are a good place to continue.</p>
      <div className="mt-9 flex flex-wrap gap-3"><Link to="/" className="btn-dark">Go to the home page</Link><Link to="/#rooms" className="btn-line">See the rooms</Link></div>
    </div>
  );
}
