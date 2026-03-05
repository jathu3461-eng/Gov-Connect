/**
 * AuthController.ts
 * Manages the logic for authentication (sign-in, sign-up, sign-out)
 */

export const AuthController = {
    // Check if user is authenticated
    isAuthenticated: () => localStorage.getItem('gov_auth') === 'true',

    // Sign out user
    signOut: () => {
        localStorage.removeItem('gov_auth');
        return true;
    }
};
