import { ArrowLeft, FileText, Calendar, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function TermsOfServicePage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-4 border-b border-border flex items-center">
        <Link href="/more" className="mr-3">
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <h1 className="text-xl font-semibold text-foreground">Terms of Service</h1>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Header Info */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mr-4">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">ProtoFrame Terms of Service</h2>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Last updated: January 15, 2024</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Please read these Terms of Service carefully before using ProtoFrame. By accessing or using our service, you
            agree to be bound by these terms.
          </p>
        </div>

        {/* Terms Content */}
        <div className="bg-card rounded-xl p-6 border border-border space-y-6">
          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">1. Acceptance of Terms</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              By accessing and using ProtoFrame ("the Service"), you accept and agree to be bound by the terms and
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">2. Description of Service</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              ProtoFrame is a platform that connects founders, entrepreneurs, and investors. The Service allows users
              to:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Discover and share founder stories</li>
              <li>• Connect with other entrepreneurs and investors</li>
              <li>• Access curated content and insights</li>
              <li>• Participate in community discussions</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">3. User Accounts</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To access certain features of the Service, you must register for an account. You are responsible for
              maintaining the confidentiality of your account credentials and for all activities that occur under your
              account. You agree to notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">4. User Content</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              You retain ownership of any content you submit, post, or display on the Service. By submitting content,
              you grant ProtoFrame a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and
              distribute your content in connection with the Service.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You are solely responsible for your content and agree not to post content that is illegal, harmful,
              threatening, abusive, defamatory, or otherwise objectionable.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">5. Privacy Policy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the
              Service, to understand our practices regarding the collection and use of your personal information.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">6. Prohibited Uses</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">You may not use the Service:</p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>
                • To violate any international, federal, provincial, or state regulations, rules, laws, or local
                ordinances
              </li>
              <li>
                • To infringe upon or violate our intellectual property rights or the intellectual property rights of
                others
              </li>
              <li>• To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>• To submit false or misleading information</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">7. Intellectual Property</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Service and its original content, features, and functionality are and will remain the exclusive
              property of ProtoFrame and its licensors. The Service is protected by copyright, trademark, and other
              laws.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">8. Termination</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may terminate or suspend your account and bar access to the Service immediately, without prior notice
              or liability, under our sole discretion, for any reason whatsoever, including without limitation if you
              breach the Terms.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">9. Disclaimer</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The information on this Service is provided on an "as is" basis. To the fullest extent permitted by law,
              ProtoFrame excludes all representations, warranties, conditions, and terms whether express or implied.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">10. Limitation of Liability</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In no event shall ProtoFrame, nor its directors, employees, partners, agents, suppliers, or affiliates, be
              liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use
              of the Service.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">11. Changes to Terms</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will
              provide at least 30 days notice prior to any new terms taking effect.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-foreground mb-3">12. Contact Information</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have any questions about these Terms of Service, please contact us at legal@protoframe.com.
            </p>
          </section>
        </div>

        {/* Important Notice */}
        <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
          <div className="flex items-center mb-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mr-2" />
            <h3 className="font-medium text-foreground">Important Notice</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            These terms constitute a legally binding agreement. By using ProtoFrame, you acknowledge that you have read,
            understood, and agree to be bound by these terms.
          </p>
        </div>
      </div>
    </div>
  )
}
