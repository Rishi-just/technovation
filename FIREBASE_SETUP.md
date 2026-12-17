# Firebase setup

Planet and event browsing is public. Sign-in and registration require a Firebase project.

1. Create a Firebase project and add a Web app.
2. In **Authentication → Sign-in method**, enable **Email/Password** and verify that email verification links are enabled.
3. Create a **Cloud Firestore** database.
4. Copy the Web app config values into `.env.local` using `.env.local.example` as the key list.
5. Publish `firestore.rules` to the project's Firestore database.
6. Restart the Next.js development server after adding `.env.local`.

New accounts receive an email verification link. Only verified accounts can open the registration form. Registration records are written to the `registrations` collection and can only be read by the account that submitted each record. This site does not collect payment.

The Firebase Web API key is a public client identifier; restrict it in Google Cloud to the domains where the site will run. Do not commit `.env.local`.
