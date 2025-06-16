import { ArrowLeft, Shield, Eye, Database, Lock, Cookie, Globe, Mail } from "lucide-react"
import Link from "next/link"

export default function PrivacyPolicyPage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border flex items-center">
        <Link href="/more" className="mr-3">
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-semibold text-foreground">Privacy Policy</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Header Info */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mr-4">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">ProtoFrame Privacy Policy</h2>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <Eye className="w-4 h-4 mr-1" />
                <span>Last updated: January 15, 2024</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            At ProtoFrame, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our service.
          </p>
        </div>

        {/* Privacy Content */}
        <div className="bg-card rounded-xl p-6 border border-border space-y-6">
          <section>
            <div className="flex items-center mb-3">
              <Database className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">1. Information We Collect</h3>
            </div>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-foreground mb-2">Personal Information</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                  We collect information you provide directly to us, such as:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Name, email address, and contact information</li>
                  <li>• Profile information and professional details</li>
                  <li>• Content you create, share, or upload</li>
                  <li>• Messages and communications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">Usage Information</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We automatically collect certain information about your use of our service, including device
                  information, IP address, browser type, and usage patterns.
                </p>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Eye className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">2. How We Use Your Information</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">We use the information we collect to:</p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Provide, maintain, and improve our services</li>
              <li>• Process transactions and send related information</li>
              <li>• Send you technical notices and support messages</li>
              <li>• Respond to your comments and questions</li>
              <li>• Personalize your experience and content recommendations</li>
              <li>• Monitor and analyze trends and usage</li>
              <li>• Detect, investigate, and prevent fraudulent activities</li>
            </ul>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">3. Information Sharing</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              We may share your information in the following circumstances:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• With other users when you choose to share content publicly</li>
              <li>• With service providers who assist us in operating our platform</li>
              <li>• When required by law or to protect our rights</li>
              <li>• In connection with a merger, sale, or acquisition</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              We do not sell, trade, or rent your personal information to third parties for marketing purposes.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Lock className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">4. Data Security</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal
              information against unauthorized access, alteration, disclosure, or destruction. However, no method of
              transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Cookie className="w-5 h-5 text-amber-600 dark:text-amber-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">5. Cookies and Tracking</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              We use cookies and similar tracking technologies to:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Remember your preferences and settings</li>
              <li>• Analyze how you use our service</li>
              <li>• Provide personalized content and advertisements</li>
              <li>• Improve our service performance</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              You can control cookies through your browser settings, but disabling them may affect your experience.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Eye className="w-5 h-5 text-teal-600 dark:text-teal-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">6. Your Rights and Choices</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">You have the right to:</p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Access and update your personal information</li>
              <li>• Delete your account and associated data</li>
              <li>• Opt out of marketing communications</li>
              <li>• Request a copy of your data</li>
              <li>• Object to certain processing activities</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              To exercise these rights, please contact us using the information provided below.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Database className="w-5 h-5 text-orange-600 dark:text-orange-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">7. Data Retention</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We retain your personal information for as long as necessary to provide our services and fulfill the
              purposes outlined in this policy. We may retain certain information for longer periods as required by law
              or for legitimate business purposes.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Globe className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">8. International Transfers</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your information may be transferred to and processed in countries other than your own. We ensure
              appropriate safeguards are in place to protect your information in accordance with this privacy policy.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Shield className="w-5 h-5 text-violet-600 dark:text-violet-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">9. Children's Privacy</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our service is not intended for children under 13 years of age. We do not knowingly collect personal
              information from children under 13. If we become aware that we have collected such information, we will
              take steps to delete it.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Eye className="w-5 h-5 text-pink-600 dark:text-pink-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">10. Changes to This Policy</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              policy on this page and updating the "Last updated" date. We encourage you to review this policy
              periodically.
            </p>
          </section>

          <section>
            <div className="flex items-center mb-3">
              <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mr-2" />
              <h3 className="text-lg font-semibold text-foreground">11. Contact Us</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Email: privacy@protoframe.com</li>
              <li>• Address: 123 Privacy Street, San Francisco, CA 94105</li>
              <li>• Phone: +1 (555) 123-4567</li>
            </ul>
          </section>
        </div>

        {/* GDPR Notice */}
        <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <div className="flex items-center mb-2">
            <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h3 className="font-medium text-foreground">GDPR Compliance</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            If you are a resident of the European Economic Area (EEA), you have additional rights under the General Data
            Protection Regulation (GDPR). We are committed to complying with GDPR requirements and protecting your
            privacy rights.
          </p>
        </div>
      </div>
    </div>
  )
}
