import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - How PAM Protects Your Data',
  description: 'How PAM collects, uses and protects your family\'s information across the app and website, in plain English - not buried in legal jargon.',
  alternates: { canonical: 'https://parentaladminmanager.com/privacy' },
}

const mail = <a href="mailto:hello@parentaladminmanager.com" className="privacy-link">hello@parentaladminmanager.com</a>

export default function PrivacyPage() {
  return (
    <main>
      <section className="hero" style={{ paddingTop: 40, paddingBottom: 20 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="eyebrow">Legal</span>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 400, fontSize: 'clamp(2.4rem,5vw,3.6rem)', lineHeight: 1.1, margin: '18px 0 10px' }}>
            Privacy Policy
          </h1>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginBottom: 0 }}>Last updated: December 2026</p>
        </div>
      </section>

      <section style={{ paddingTop: 10, paddingBottom: 80 }}>
        <div className="privacy-body container" style={{ maxWidth: 760 }}>

          <div className="privacy-section">
            <h2>Our Commitment to Your Privacy</h2>
            <p>PAM (Parental Admin Manager) is committed to protecting the privacy of every family that uses our platform. This Privacy Policy explains what information we collect, how we use it, and the choices you have. PAM is currently offered only to residents of Australia, and this Privacy Policy is written to meet the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles. By using PAM, you agree to the practices described here.</p>
          </div>

          <div className="privacy-section">
            <h2>Who We Are</h2>
            <p>PAM (Parental Admin Manager) is an Australian app that helps parents organise and manage family administrative tasks, including appointment and school reminders, family calendars, child profiles and health records, daily tracking, notes, and family photos and memories. References to &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;PAM&rdquo; in this policy mean the PAM team.</p>
            <p>For privacy-related enquiries, contact us at: {mail}</p>
          </div>

          <div className="privacy-section">
            <h2>What Information We Collect</h2>

            <h3>Account Information</h3>
            <p>When you create an account, we collect your name and email address, and a password if you sign up with email. If you sign in with Apple or Google, we receive your name and email address from that provider. If you choose to add a profile photo, that image is also stored.</p>

            <h3>Child Profiles</h3>
            <p>To provide our core features, you may create profiles for your children. This may include a first name or nickname, date of birth, and information you log in the app, such as sleep, feeding, growth measurements and milestones.</p>

            <h3>Health Information</h3>
            <p>If you choose to, you can record health details for your children, such as allergies, medications, immunisations, Medicare details, and contact details for doctors and other care providers. Health information is &ldquo;sensitive information&rdquo; under the Privacy Act. We collect it only when you enter it, and only use it to show it back to you and to the family members you invite. Adding health information is always optional.</p>

            <h3>Family Content</h3>
            <p>Where you use PAM to store photos, videos, voice notes, documents, journal entries, or other family &ldquo;memories&rdquo;, we store that content on your behalf so that it can be displayed back to you and your family members within the app.</p>

            <h3>Voice Features</h3>
            <p>When you use the voice assistant, your speech is converted to text by your phone&apos;s speech recognition service. On iPhone this is Apple&apos;s speech recognition, which runs on the device where supported and otherwise on Apple&apos;s servers. On Android this is Google&apos;s speech recognition service. On supported iPhones, the text is then interpreted by Apple&apos;s on-device language model. We store the resulting entry (for example, a sleep log or a task), and the audio only if you choose to save a voice note.</p>

            <h3>Device Information</h3>
            <p>We collect information about the devices you use with PAM, including device type, operating system version, app version, and a notification token so we can send you reminders.</p>

            <h3>Location</h3>
            <p>PAM does not collect your location or your children&apos;s location, and the app does not ask for location permission.</p>

            <h3>Subscription Information</h3>
            <p>Paid subscriptions in the app are purchased through the Apple App Store or Google Play. Apple and Google process the payment, and we do not receive your card details or billing address. We receive confirmation of your subscription, such as the plan, renewal date and a transaction reference. If you buy a gift subscription on our website, payment is processed by Stripe, and we receive the purchaser&apos;s name, email address and the recipient details you enter, but not your card details.</p>

            <h3>Usage Data</h3>
            <p>We collect information about how you use PAM, such as features accessed and in-app interactions, and crash reports when something goes wrong, to help us fix problems and improve the product.</p>
          </div>

          <div className="privacy-section">
            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, operate, and maintain the PAM app and its features</li>
              <li>Set up and manage family accounts, child profiles and family member access</li>
              <li>Store and display the information and content you choose to add</li>
              <li>Send you the reminders and notifications you have set up</li>
              <li>Manage your subscription status</li>
              <li>Send you important service notifications, security alerts, and support messages</li>
              <li>Improve and personalise your experience</li>
              <li>Diagnose technical issues and ensure the security of your account</li>
              <li>Meet our legal and compliance obligations under Australian law</li>
            </ul>
            <p>We will not use your information for purposes that are incompatible with those listed above without your consent.</p>
          </div>

          <div className="privacy-section">
            <h2>Artificial Intelligence</h2>
            <p>We do not send your family&apos;s or your children&apos;s information to third-party AI services, and we do not use your information to train AI models. The only AI processing in PAM is the voice assistant described above, which uses Apple&apos;s or Google&apos;s built-in speech and language features on your phone.</p>
          </div>

          <div className="privacy-section">
            <h2>How We Share Your Information</h2>
            <p>We do not sell your personal information to third parties. We may share information in the following limited circumstances:</p>

            <h3>Family Members You Invite</h3>
            <p>Other people can see your family&apos;s information only if you invite them. Each person you invite is given a role, such as parent, caregiver or view-only, which limits what they can see and do. For example, a caregiver can see only the photos and memories they uploaded themselves. You can remove a family member at any time.</p>

            <h3>Service Providers</h3>
            <p>We work with a small number of trusted providers who process data on our behalf. They are required to handle data securely and only as directed by us:</p>
            <ul>
              <li><strong>Google Firebase and Google Cloud:</strong> account sign-in, database, file storage, notifications and app analytics</li>
              <li><strong>Apple and Google:</strong> app store subscriptions, Sign in with Apple and Google sign-in, and voice recognition</li>
              <li><strong>Sentry:</strong> crash and error reporting</li>
              <li><strong>PostHog:</strong> product analytics</li>
              <li><strong>Brevo:</strong> sending account and service emails</li>
              <li><strong>Stripe:</strong> payment for gift subscriptions bought on our website</li>
            </ul>

            <h3>Overseas Disclosure</h3>
            <p>Some of these providers process personal information outside Australia. Background tasks that send reminders, notifications and emails run on Google Cloud servers in the United States and process the information needed for that task. PostHog processes analytics in the United States, Sentry and Brevo process data in the European Union, and Apple, Google and Stripe may process data in the United States and other countries where they operate. Where this occurs, we take reasonable steps to ensure the overseas recipient handles your information in a manner consistent with the Australian Privacy Principles, including through contractual protections.</p>

            <h3>Legal Requirements</h3>
            <p>We may disclose information where required by law, court order, or a government authority in Australia.</p>

            <h3>Business Transfers</h3>
            <p>If PAM is acquired or merged with another entity, your information may be transferred as part of that transaction. We will notify you before this occurs.</p>

            <p>We do not share child profile or health information with advertisers or third-party marketing platforms.</p>
          </div>

          <div className="privacy-section">
            <h2>Children&apos;s Privacy</h2>
            <p>PAM is designed for use by parents and guardians. Child profiles within the app are created and managed by the account holder (the parent or guardian). Children do not have accounts and cannot log in. We do not knowingly collect personal information directly from children, and children should not create their own PAM accounts.</p>
            <p>PAM has no public profiles, social feed or messaging between users, so a child&apos;s information is never visible to anyone outside the family members you invite.</p>
            <p>If you believe a child has provided personal information to us without parental consent, please contact us at {mail} and we will promptly delete it.</p>
          </div>

          <div className="privacy-section">
            <h2>Subscription and Billing</h2>
            <p>PAM offers a free plan and optional paid subscriptions. Paid subscriptions automatically renew at the end of each billing period unless cancelled before the renewal date. You can manage or cancel your subscription at any time through the App Store or Google Play.</p>
            <p>Refunds are handled through Apple or Google in line with their refund processes and your rights under the Australian Consumer Law. For billing queries, contact us at {mail}.</p>
          </div>

          <div className="privacy-section">
            <h2>Data Storage and Security</h2>
            <p>Your family&apos;s information is stored on Google Cloud servers in Australia: the database in Melbourne, and photos and files in Sydney. As noted above, some background tasks and service providers process data overseas. We use industry-standard security measures including encryption in transit and at rest, and access rules that allow only members of your family to read your family&apos;s data.</p>
            <p>While we take every reasonable precaution, no method of data transmission or storage is 100% secure. We encourage you to use a strong, unique password and to contact us immediately if you suspect any unauthorised access to your account.</p>
          </div>

          <div className="privacy-section">
            <h2>How Long We Keep Your Data</h2>
            <p>We retain your personal information for as long as your account is active, or as long as necessary to provide our services. Signing out of the app does not delete your information. If you delete your account, we will delete or de-identify your personal information within 30 days, except where we are required to retain it by law. Billing records may be retained for up to seven years to meet our obligations under Australian tax law.</p>
          </div>

          <div className="privacy-section">
            <h2>Your Rights and Choices</h2>
            <p>Under the Australian Privacy Act, you have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Correct information that is inaccurate, incomplete, or out of date</li>
              <li>Delete your account and associated data, in the app under Settings or at <a href="/delete-account" className="privacy-link">parentaladminmanager.com/delete-account</a></li>
              <li>Remove any information you have added, including health information, at any time</li>
              <li>Opt out of non-essential communications at any time</li>
            </ul>
            <p>To exercise any of these rights, contact us at {mail}. We will respond within a reasonable timeframe (generally within 30 days).</p>
          </div>

          <div className="privacy-section">
            <h2>Cookies and Analytics</h2>
            <p>Our website uses cookies and similar technologies, including Google Analytics, to understand how visitors interact with it. You can control cookie preferences through your browser settings. The PAM app does not show advertising and does not use advertising cookies.</p>
          </div>

          <div className="privacy-section">
            <h2>Where PAM Operates</h2>
            <p>PAM is currently offered only to users located in Australia. If we expand to other countries in future, we will update this Privacy Policy to reflect any additional rights or obligations that apply to users in those countries.</p>
          </div>

          <div className="privacy-section">
            <h2>Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. When we do, we will revise the &ldquo;last updated&rdquo; date at the top of this page and, where changes are material, notify you via email or an in-app notice. We encourage you to review this policy periodically.</p>
          </div>

          <div className="privacy-section">
            <h2>Complaints</h2>
            <p>If you have a concern about how we handle your personal information, please contact us first at {mail}. If you are not satisfied with our response, you have the right to lodge a complaint with the Office of the Australian Information Commissioner (OAIC) at <a href="https://oaic.gov.au" target="_blank" rel="noreferrer" className="privacy-link">oaic.gov.au</a>.</p>
          </div>

          <div className="privacy-section">
            <h2>Contact Us</h2>
            <p>For any privacy-related questions, email {mail}.</p>
          </div>

        </div>
      </section>
    </main>
  )
}
