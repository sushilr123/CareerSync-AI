import { Link } from "react-router";
import "../auth.form.scss";

const Register = () => {
  return (
    <main className="auth-page auth-page--register">
      <section className="auth-shell">
        <aside className="auth-brand">
          <span className="brand-kicker">CareerSync AI</span>
          <h1>Build your launchpad in under two minutes.</h1>
          <p>
            Create your account to unlock structured applications, reminders,
            and AI-powered guidance tailored to your career path.
          </p>
        </aside>

        <div className="auth-panel">
          <h2>Create account</h2>
          <form className="auth-form" action="">
            <div className="input-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                required
                placeholder="Pick a username"
              />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="you@domain.com"
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                placeholder="Create a strong password"
              />
            </div>
            <p className="input-help">
              Use at least 8 characters for better security.
            </p>
            <button className="button" type="submit">
              Register
            </button>
          </form>
          <p className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Register;
