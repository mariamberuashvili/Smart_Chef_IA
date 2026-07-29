import { Injectable, computed, signal } from '@angular/core';
import {
  Auth,
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { firebaseApp } from '../config/firebase.config';

// Maps Firebase's error codes to i18n keys so the UI never shows raw
// "auth/invalid-credential"-style strings to the user.
const ERROR_KEYS: Record<string, string> = {
  'auth/invalid-credential': 'auth.errors.invalidCredentials',
  'auth/invalid-email': 'auth.errors.invalidEmail',
  'auth/user-disabled': 'auth.errors.userDisabled',
  'auth/user-not-found': 'auth.errors.invalidCredentials',
  'auth/wrong-password': 'auth.errors.invalidCredentials',
  'auth/email-already-in-use': 'auth.errors.emailInUse',
  'auth/weak-password': 'auth.errors.weakPassword',
  'auth/too-many-requests': 'auth.errors.tooManyRequests',
  'auth/network-request-failed': 'auth.errors.network',
  'auth/popup-closed-by-user': 'auth.errors.popupClosed',
  'auth/cancelled-popup-request': 'auth.errors.popupClosed',
  'auth/popup-blocked': 'auth.errors.popupBlocked',
};

const googleProvider = new GoogleAuthProvider();

export class AuthActionError extends Error {
  constructor(readonly messageKey: string) {
    super(messageKey);
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth: Auth = getAuth(firebaseApp);

  readonly user = signal<User | null>(this.auth.currentUser);
  readonly isAuthReady = signal(false);
  readonly isAuthenticated = computed(() => this.user() !== null);

  constructor() {
    onAuthStateChanged(this.auth, (user) => {
      this.user.set(user);
      this.isAuthReady.set(true);
    });
  }

  async login(email: string, password: string): Promise<void> {
    await this.run(() => signInWithEmailAndPassword(this.auth, email, password));
  }

  async register(name: string, email: string, password: string): Promise<void> {
    const credential = await this.run(() =>
      createUserWithEmailAndPassword(this.auth, email, password),
    );
    await updateProfile(credential.user, { displayName: name });
    this.user.set(credential.user);
  }

  async loginWithGoogle(): Promise<void> {
    await this.run(() => signInWithPopup(this.auth, googleProvider));
  }

  async recoverPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(this.auth, email);
    } catch (error) {
      const code = (error as { code?: string }).code ?? '';
      // Don't reveal whether an account exists for this email.
      if (code === 'auth/user-not-found') {
        return;
      }
      throw new AuthActionError(ERROR_KEYS[code] ?? 'auth.errors.generic');
    }
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  private async run<T>(action: () => Promise<T>): Promise<T> {
    try {
      return await action();
    } catch (error) {
      const code = (error as { code?: string }).code ?? '';
      throw new AuthActionError(ERROR_KEYS[code] ?? 'auth.errors.generic');
    }
  }
}
