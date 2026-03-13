import { Link } from "react-router";
import "../auth.form.scss";

const Login = () => {
  return (
    <main className="auth-page auth-page--login">
      <section className="auth-shell">
        <aside className="auth-brand">
          <span className="brand-kicker">CareerSync AI</span>
          <h1>Focus on career moves, not account friction.</h1>
          <p>
            Sign in to continue where you left off and get personalized job
            tracking, smart profile insights, and application momentum.
          </p>
        </aside>

        <div className="auth-panel">
          <h2>Welcome back</h2>
          <form className="auth-form" action="">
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
                placeholder="Enter your password"
              />
            </div>
            <p className="input-help">
              Use the same account you used during signup.
            </p>
            <button className="button" type="submit">
              Login
            </button>
          </form>
          <p className="auth-footer">
            New here? <Link to="/register">Create your account</Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
