import { FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { getAuthErrorMessage } from '../utils/authErrors';

export const Login = () => {
  const { login, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(email, password);
    } catch (loginError) {
      setError(getAuthErrorMessage(loginError, 'login'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-zinc-50 px-4">
      <Card className="w-full max-w-md p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Smart Task Management System</p>
        <h1 className="mt-2 text-2xl font-bold text-zinc-950">Login</h1>
        <p className="mt-2 text-sm text-zinc-500">Access your private scheduling dashboard.</p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error ? <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <p className="mt-5 text-sm text-zinc-600">
          Need an account?{' '}
          <Link className="font-semibold text-zinc-950 underline" to="/register">
            Register
          </Link>
        </p>
      </Card>
    </div>
  );
};
