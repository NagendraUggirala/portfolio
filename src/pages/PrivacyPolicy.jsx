import { useEffect } from "react";

const styles = {
  page: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "48px 20px 80px",
    fontFamily: "Georgia, 'Times New Roman', serif",
    lineHeight: 1.7,
    color: "#1f2933",
    background: "#ffffff",
  },
  h1: { fontSize: "2rem", marginBottom: 4 },
  h2: { fontSize: "1.25rem", marginTop: 32, marginBottom: 8 },
  muted: { color: "#52606d", marginTop: 0 },
  link: { color: "#0b5cad" },
};

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | Freelance Connect";
  }, []);

  return (
    <main style={styles.page}>
      <h1 style={styles.h1}>Privacy Policy</h1>
      <p style={styles.muted}>Last updated: 14 December 2026</p>

      <p>
        This policy explains how Freelance Connect ("we", "us") collects and uses
        your information when you submit a form on our Facebook or Instagram ads,
        or when you visit this website.
      </p>

      <h2 style={styles.h2}>What we collect</h2>
      <p>
        When you fill out a lead form, we collect the details you provide: your
        full name, email address, and phone number. When you visit this website,
        we may collect basic usage data such as pages viewed, device type, and
        browser, through the Meta Pixel and similar tools.
      </p>

      <h2 style={styles.h2}>How we use your information</h2>
      <p>
        We use your details only to contact you about freelancing opportunities
        and our services, to reply to your enquiries, and to improve our website
        and advertising. We do not sell your personal information.
      </p>

      <h2 style={styles.h2}>Sharing your information</h2>
      <p>
        We do not share your information with third parties, except service
        providers that help us operate our business (for example Meta, which
        delivers the ads and lead forms) or when the law requires it.
      </p>

      <h2 style={styles.h2}>Cookies and the Meta Pixel</h2>
      <p>
        This website uses the Meta Pixel to measure how our ads perform and to
        show relevant ads. You can control ad personalisation in your Facebook
        and Instagram ad settings, or block cookies in your browser.
      </p>

      <h2 style={styles.h2}>How long we keep your data</h2>
      <p>
        We keep your information only as long as needed for the purposes above,
        or as required by law. After that, we delete it.
      </p>

      <h2 style={styles.h2}>Your choices</h2>
      <p>
        You can ask us to access, correct, or delete your personal information,
        or to stop contacting you, at any time. Email us at the address below and
        we will respond as soon as we can.
      </p>

      <h2 style={styles.h2}>Contact us</h2>
      <p>
        Freelance Connect
        <br />
        Email:{" "}
        <a style={styles.link} href="mailto:nagendrauggirala@gmail.com">
          nagendrauggirala@gmail.com
        </a>
      </p>

      <h2 style={styles.h2}>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows
        when it was last changed.
      </p>
    </main>
  );
}
