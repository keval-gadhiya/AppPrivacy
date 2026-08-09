import { site } from "./site";
import type { ContentSection } from "./privacy-content";

export const termsSections: ContentSection[] = [
  {
    id: "acceptance",
    heading: "Acceptance of Terms",
    paragraphs: [
      `By downloading or using ${site.name}, you agree to these Terms of Use. If you do not agree, please do not use the app.`,
    ],
  },
  {
    id: "appropriate-use",
    heading: "Appropriate Use",
    paragraphs: [
      "You agree to use Save Later only for lawful purposes and in a way that does not misuse the app, interfere with its normal operation, or attempt to compromise device security features.",
    ],
  },
  {
    id: "saved-content",
    heading: "User Responsibility for Saved Content",
    paragraphs: [
      "You are responsible for the links, notes, tags, collections, reminders, and other content you save in the app. Save Later provides tools to organize that content locally on your device; it does not review or endorse the websites or materials you choose to save.",
    ],
  },
  {
    id: "passwords",
    heading: "User Responsibility for Stored Passwords",
    paragraphs: [
      "If you use the Password Vault, you are responsible for the credentials you choose to store and for keeping your device secure (including Face ID, Touch ID, or device passcode settings).",
      "Save Later helps protect password secrets using iOS Keychain storage and device authentication, but you remain responsible for access to your device and for any consequences of sharing device access with others.",
    ],
  },
  {
    id: "external-websites",
    heading: "External Websites",
    paragraphs: [
      "Saved links may lead to third-party websites. Those sites are not controlled by Save Later, and their content, availability, and privacy practices are their own responsibility.",
    ],
  },
  {
    id: "availability",
    heading: "App Availability",
    paragraphs: [
      "We aim to keep Save Later reliable, but we do not guarantee uninterrupted availability. Features may change over time as the app is improved.",
    ],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    paragraphs: [
      'Save Later is provided “as is” and “as available.” To the fullest extent permitted by law, we make no warranties — express or implied — about uninterrupted operation, absolute security, or fitness for a particular purpose.',
    ],
  },
  {
    id: "liability",
    heading: "Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, Keval Gadhiya and Save Later are not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, credentials, or profits arising from your use of the app.",
      "Some jurisdictions do not allow certain limitations; in those cases, the limitation applies only to the extent permitted.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to Terms",
    paragraphs: [
      "We may update these Terms of Use from time to time. The “Last updated” date on this page will reflect the latest revision. Continued use of the app after changes means you should review the updated terms.",
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    paragraphs: [
      `Questions about these Terms of Use can be sent to ${site.contactEmail}.`,
      `Developer: ${site.publisher}`,
    ],
  },
];
