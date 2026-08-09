export type SupportTopic = {
  title: string;
  body: string;
};

export const supportTopics: SupportTopic[] = [
  {
    title: "Saving a link",
    body: "Add a URL from within Save Later, or paste a link when creating a new save. You can attach notes and organize the item after it is saved.",
  },
  {
    title: "Using the Share Sheet",
    body: "From Safari or another app, open the iOS Share Sheet and choose Save Later. The shared content is processed only when you explicitly share it with the app.",
  },
  {
    title: "Organizing saves",
    body: "Use tags and collections to group related saves around the things that matter to you. You can update organization details anytime from a saved item.",
  },
  {
    title: "Creating reminders",
    body: "Set a reminder on a saved item when you want to come back later. Reminders use optional local notifications and are not required for basic saving.",
  },
  {
    title: "Using Favorites",
    body: "Mark important saves as favorites so they stay easy to find when you return to the app.",
  },
  {
    title: "Using the Password Vault",
    body: "The Passwords section is separate from saved links. Add a website or service name, username, and password. Password secrets are stored using the iOS Keychain.",
  },
  {
    title: "Unlocking the vault",
    body: "Unlock the vault with Face ID, Touch ID, or your device passcode. The vault can lock again automatically after the inactivity period you configure.",
  },
  {
    title: "Managing notifications",
    body: "Notification permission is optional and used for reminders you create. You can change notification access anytime in iOS Settings.",
  },
  {
    title: "Deleting saved content",
    body: "Delete individual saves or password entries from within the app. Removing the app from your device also removes associated app data according to iOS behavior.",
  },
];
