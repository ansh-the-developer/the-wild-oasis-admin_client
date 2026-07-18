import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { createGuest, getGuest } from "./data-service";

// Main authentication configuration object for NextAuth.
// This controls how sign-in works, which providers are enabled,
// and how user data is stored in the auth flow.
const authConfig = {
  // List of authentication providers. Here we use Google OAuth.
  providers: [
    Google({
      // Read the Google client credentials from environment variables.
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],

  // Callbacks let you customize the auth lifecycle.
  callbacks: {
    // Runs when a route wants to check whether the user is allowed.
    // Returning true means the user is authenticated and can access the page.
    authorized({ auth }) {
      return !!auth?.user;
    },

    // Runs after a user signs in successfully.
    // We check whether this person already exists in the guest table;
    // if not, we create a new guest record.
    async signIn({ user }) {
      try {
        // Try to find a guest by the user's email.
        let guest = await getGuest(user.email);

        // If no guest exists, create one.
        if (!guest) {
          guest = await createGuest({ email: user.email, fullName: user.name });
        }

        // Attach the guest ID to the user object so it can be carried into JWT.
        user.guestId = guest.id;
        return true;
      } catch (error) {
        // If anything fails, log the error and block sign-in.
        console.error("Guest sign in failed", error);
        return false;
      }
    },

    // Runs when the JWT token is created or updated.
    // We store the guestId in the token so it survives across requests.
    async jwt({ token, user }) {
      if (user?.guestId) token.guestId = user.guestId;
      return token;
    },

    // Runs when the session is created or refreshed.
    // We copy the guestId from the token to the session user object.
    async session({ session, token }) {
      if (session.user) {
        session.user.guestId = token.guestId;

        // Fallback: if guestId is missing, try to fetch it again from the database.
        if (!session.user.guestId && session.user.email) {
          const guest = await getGuest(session.user.email);
          session.user.guestId = guest?.id;
        }
      }

      return session;
    },
  },

  // Custom page configuration.
  // This sends users to /login instead of the default NextAuth sign-in page.
  pages: {
    signIn: "/login",
  },
};

// Initialize NextAuth with the above configuration.
// This exports the auth helpers and route handlers used by the app.
export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authConfig);

