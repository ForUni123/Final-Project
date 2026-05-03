import { FirebaseError } from 'firebase/app';

export const getAuthErrorMessage = (error: unknown, action: 'login' | 'register'): string => {
  if (!(error instanceof FirebaseError)) {
    return action === 'register'
      ? 'Unable to create account. Please try again.'
      : 'Unable to log in. Please try again.';
  }

  const messages: Record<string, string> = {
    'auth/email-already-in-use': 'This email is already registered. Try logging in instead.',
    'auth/invalid-email': 'The email address is not valid.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/operation-not-allowed': 'Email/password registration is not enabled in Firebase Authentication.',
    'auth/configuration-not-found': 'Firebase Authentication is not configured for this project.',
    'auth/unauthorized-domain': 'This domain is not authorized in Firebase Authentication settings.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/user-not-found': 'No account exists for this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/network-request-failed': 'Network error. Check your internet connection and try again.'
  };

  return messages[error.code] ?? `${error.message} (${error.code})`;
};
