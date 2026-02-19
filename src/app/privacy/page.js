"use client";

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-gray-600">
           <p>Last updated: October 24, 2026</p>
           
           <h3>1. Introduction</h3>
           <p>Welcome to Heavens Resort (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.</p>

           <h3>2. Data We Collect</h3>
           <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
           <ul>
               <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
               <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
               <li><strong>Financial Data:</strong> includes bank account and payment card details (processed securely via Stripe).</li>
               <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products and services you have purchased from us.</li>
           </ul>

           <h3>3. How We Use Your Data</h3>
           <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
           <ul>
               <li>To facilitate your bookings and improve our services.</li>
               <li>To manage our relationship with you.</li>
               <li>To send you newsletters and promotional materials (only if you have opted in).</li>
           </ul>

           <h3>4. Data Security</h3>
           <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed.</p>

           <h3>5. Your Legal Rights</h3>
           <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to access, correct, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.</p>
           
           <p>If you wish to exercise any of the rights set out above, please contact us at privacy@heavensresort.com.</p>
        </div>
      </div>
    </div>
  );
}
