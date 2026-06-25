import "./AuthLayout.css";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <section className="auth-page">
      <div className="auth-glow glow1"></div>
      <div className="auth-glow glow2"></div>

      <div className="auth-card">
        <div className="auth-top">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        {children}
      </div>
    </section>
  );
};

export default AuthLayout;