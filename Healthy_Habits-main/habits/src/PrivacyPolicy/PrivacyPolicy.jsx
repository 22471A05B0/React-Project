import React from 'react';
import './PrivacyPolicy.css'; // Import custom CSS for styling

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-container">
      <h1>Privacy Policy</h1>
      <p>Effective Date: January 1, 2025</p>

      <h2>1. Introduction</h2>
      <p>Welcome to Healthy Habits. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>

      <h2>2. Information We Collect</h2>
      <p>We may collect information about you in a variety of ways, including:</p>
      <ul className='privacy-list'>
        <li><strong>Personal Data:</strong> Name, email address, phone number, etc.</li>
        <li><strong>Usage Data:</strong> Information on how you use our website and services.</li>
        <li><strong>Cookies:</strong> Data collected through cookies and similar technologies.</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect in the following ways:</p>
      <ul>
        <li>To provide, maintain, and improve our services.</li>
        <li>To personalize your experience on our site.</li>
        <li>To communicate with you about updates, offers, and other information.</li>
        <li>To monitor and analyze usage and trends to improve your experience.</li>
      </ul>

      <h2>4. Sharing Your Information</h2>
      <p>We may share your information with third parties only in the following situations:</p>
      <ul>
        <li>With your consent.</li>
        <li>With service providers who perform services on our behalf.</li>
        <li>To comply with legal obligations or protect our rights.</li>
      </ul>

      <h2>5. Your Rights</h2>
      <p>You have the right to access, update, or delete your personal information. To exercise these rights, please contact us at <a href="mailto:privacy@healthyhabits.com">privacy@healthyhabits.com</a>.</p>

      <h2>6. Data Security</h2>
      <p>We take reasonable measures to protect your information from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or method of electronic storage is 100% secure.</p>

      <h2>7. Changes to This Privacy Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>

      <h2>8. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <p>Email: <a href="mailto:privacy@healthyhabits.com">privacy@healthyhabits.com</a></p>
      <p>Phone: +91 908765432</p>
    </div>
  );
};

export default PrivacyPolicy;
