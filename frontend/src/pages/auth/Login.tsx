import {notify} from '../../lib/notify';
import { API_BASE_URL, ApiError, apiFetch } from "../../lib/api";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, CheckCircle } from "lucide-react";
import { signInWithGoogle } from "../../firebase"; // ✅ import Firebase helper
import { trackEvent } from "../../utils/analytics";
import AuthShell from "../../components/AuthShell";


const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [linkToken,setLinkToken]=useState('');
  const [linkPassword,setLinkPassword]=useState('');

  useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => navigate("/profile", { replace: true }), 1200);
    return () => window.clearTimeout(timer);
  }, [success, navigate]);


  // 🔐 Normal Login (existing)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await apiFetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      trackEvent("login", { method: "email" });
      setSuccess(true);
    } catch (err) {
      setSuccess(false);
      notify(err instanceof ApiError ? err.message : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    let idToken = linkToken;
    try {
      if (!idToken) idToken = await (await signInWithGoogle()).getIdToken();

      const res = await apiFetch(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, password: linkPassword || undefined }),
      });

      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      navigate("/profile", { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.code === "LINK_PASSWORD_REQUIRED") {
        setLinkToken(idToken);
        return;
      }
      notify(err instanceof ApiError ? err.message : "Google sign-in failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };


  return (
    <AuthShell title="Sign in" intro="See your stays and saved guest details.">
      <button type="button" onClick={handleGoogleLogin} disabled={googleLoading || loading} className="btn-line w-full">
        {googleLoading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <GoogleMark />}
        {googleLoading ? "Signing in with Google…" : linkToken ? "Connect Google and sign in" : "Continue with Google"}
      </button>
      {linkToken && (
        <div className="mt-4 grid gap-3 rounded-md bg-cream p-5" role="status">
          <p>You already have a Calm Rest account. Enter its password once to connect Google.</p>
          <label className="label">Existing account password<input type="password" autoComplete="current-password" value={linkPassword} onChange={(e) => setLinkPassword(e.target.value)} className="field mt-1.5" /></label>
          <button type="button" className="link justify-self-start" onClick={() => { setLinkToken(""); setLinkPassword(""); }}>Cancel</button>
        </div>
      )}
      <p className="my-6 flex items-center gap-4 text-stone-650 before:h-px before:flex-1 before:bg-sand after:h-px after:flex-1 after:bg-sand">or use your email</p>
      <form onSubmit={handleSubmit} className="grid gap-5">
        <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" required /></div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <div className="relative">
            <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field pr-12" required />
            <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-0 top-0 grid h-12 w-12 place-items-center text-stone-650" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
          </div>
        </div>
        <button type="submit" disabled={loading || googleLoading || success} className="btn-dark">
          {loading && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}{success && <CheckCircle className="h-5 w-5" aria-hidden="true" />}
          {loading ? "Signing in…" : success ? "Signed in" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 flex flex-wrap justify-between gap-3"><Link to="/forgot-password" className="link">Forgot password?</Link><Link to="/register" className="link">Create an account</Link></p>
    </AuthShell>
  );
};

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4a10.6 10.6 0 0 1-4.6 7v5.7h7.4c4.4-4 6.9-10 6.900-16.700z" />
      <path fill="#34A853" d="M24 47c6.200 0 11.400-2.100 15.200-5.600l-7.400-5.700c-2 1.400-4.700 2.200-7.800 2.200-6 0-11-4-12.800-9.500H3.600v5.900A23 23 0 0 0 24 47z" />
      <path fill="#FBBC05" d="M11.200 28.400a13.800 13.800 0 0 1 0-8.800v-5.900H3.600a23 23 0 0 0 0 20.600z" />
      <path fill="#EA4335" d="M24 10.100c3.400 0 6.400 1.200 8.800 3.400l6.500-6.500A23 23 0 0 0 3.600 13.700l7.600 5.900C13 14.100 18 10.100 24 10.100z" />
    </svg>
  );
}

export default Login;
