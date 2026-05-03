import { FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { getAuthErrorMessage } from '../utils/authErrors';

export const Register = () => {
  const { register, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await register(email, password);
    } catch (registrationError) {
      setError(getAuthErrorMessage(registrationError, 'register'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-zinc-50 px-4">
      <Card className="w-full max-w-md p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Bachelor Final Project</p>
        <h1 className="mt-2 text-2xl font-bold text-zinc-950">Create Account</h1>
        <p className="mt-2 text-sm text-zinc-500">Register to store your tasks in a user-specific Firestore path.</p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-zinc-950 focus:ring-zinc-500"
            />
            Show password
          </label>
          {error ? <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </Button>
        </form>

        <p className="mt-5 text-sm text-zinc-600">
          Already registered?{' '}
          <Link className="font-semibold text-zinc-950 underline" to="/login">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};
