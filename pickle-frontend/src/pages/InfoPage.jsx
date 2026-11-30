
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const storeEmail = "hello@shadruchulu.com";
const storePhone = "+91 90000 00000";

const pageContent = {
  "/contact": {
    label: "CUSTOMER SUPPORT",
    title: "Contact Us",
    intro:
      "We would love to hear from you. Whether you have a question about our pickles, an order, or simply want to share your experience, feel free to get in touch with us.",
    sections: [
      {
        heading: "Email Us",
        paragraphs: [
          "For product enquiries, order-related questions, feedback or any other assistance, you can reach us through email.",
          `Email: ${storeEmail}`,
        ],
      },
      {
        heading: "Call Our Customer Care",
        paragraphs: [
          "Need immediate assistance? Give our customer care team a call during business hours.",
          `Phone: ${storePhone}`,
        ],
      },
      {
        heading: "Business Hours",
        paragraphs: [
          "Monday to Saturday: 9:00 AM – 6:00 PM",
          "Sunday: Closed",
        ],
      },
      {
        heading: "Our Location",
        paragraphs: [
          "Vijayawada, Andhra Pradesh, India.",
          "We bring authentic Andhra flavours to homes across India.",
        ],
      },
    ],
  },

  "/shipping": {
    label: "DELIVERY INFORMATION",
    title: "Shipping Information",
    intro:
      "At Shadruchulu, we take care to prepare and pack every order so that our authentic Andhra pickles reach you in the best possible condition.",
    sections: [
      {
        heading: "Order Processing",
        paragraphs: [
          "Orders are generally processed within 1–2 business days after confirmation.",
          "Processing may take a little longer during holidays, weekends or periods of high demand.",
        ],
      },
      {
        heading: "Delivery Timeline",
        paragraphs: [
          "Estimated delivery time is 3–7 business days after dispatch, depending on your location and courier service.",
          "Delivery timelines are estimates and may vary due to circumstances beyond our control.",
        ],
      },
      {
        heading: "Shipping Charges",
        paragraphs: [
          "Applicable shipping charges, if any, will be displayed during checkout before you confirm your order.",
        ],
      },
      {
        heading: "Order Tracking",
        paragraphs: [
          "Where tracking is available, shipment details will be shared after your order has been dispatched.",
        ],
      },
      {
        heading: "Delivery Assistance",
        paragraphs: [
          "If your order is delayed or you experience a delivery issue, please contact our customer care team with your order details.",
        ],
      },
    ],
  },

  "/returns": {
    label: "CUSTOMER SATISFACTION",
    title: "Returns & Refunds",
    intro:
      "We take great care in preparing and packing our products. However, if you face any issue with your order, please get in touch with us. We will be happy to assist you.",
    sections: [
      {
        heading: "Damaged or Defective Products",
        paragraphs: [
          "If your order arrives damaged, leaking, or in an unsuitable condition, please inform us as soon as possible after delivery.",
          "Please keep the product and its original packaging and share clear photographs of the issue with our customer care team.",
        ],
      },
      {
        heading: "Incorrect or Missing Items",
        paragraphs: [
          "If you receive an incorrect product or an item is missing from your order, contact us with your order number and relevant details.",
        ],
      },
      {
        heading: "Returns & Food Safety",
        paragraphs: [
          "For food safety and hygiene reasons, opened or used food products are generally not eligible for return.",
          "Exceptions may be considered in cases involving damaged, defective, or incorrectly delivered products.",
        ],
      },
      {
        heading: "How to Request a Refund or Replacement",
        paragraphs: [
          "Please contact us through email or customer care with your order number, a description of the issue and supporting photographs where applicable.",
          "Our team will review your request and guide you through the next steps. Eligible refunds or replacements will be handled after verification.",
        ],
      },
      {
        heading: "Contact Customer Care",
        paragraphs: [
          `Email: ${storeEmail}`,
          `Phone: ${storePhone}`,
          "Please keep your order number ready when contacting us so we can assist you faster.",
        ],
      },
    ],
  },

  "/privacy": {
    label: "YOUR PRIVACY MATTERS",
    title: "Privacy Policy",
    intro:
      "At Shadruchulu, we respect your privacy and are committed to protecting the personal information you share with us while using our website and services.",
    sections: [
      {
        heading: "Information We Collect",
        paragraphs: [
          "When you browse our website, create an account or place an order, we may collect information such as your name, email address, phone number, billing address and delivery address.",
          "We may also collect information related to your orders, transactions and interactions with our website.",
        ],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: [
          "Your information may be used to process and deliver orders, communicate order updates, respond to enquiries, provide customer support and improve our products and services.",
          "We may also use relevant information to notify you about offers, promotions or updates where permitted by applicable law.",
        ],
      },
      {
        heading: "Payment Information",
        paragraphs: [
          "Online payments may be processed through third-party payment service providers.",
          "Payment transactions are subject to the privacy and security practices of the respective payment providers.",
        ],
      },
      {
        heading: "Sharing of Information",
        paragraphs: [
          "We do not sell your personal information to third parties.",
          "Information may be shared with trusted service providers, such as delivery partners, payment processors and technology providers, when necessary to operate our store and fulfil your orders.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "Our website may use cookies and similar technologies to improve website functionality, remember preferences and understand how visitors use our website.",
          "You can manage cookie preferences through your browser settings.",
        ],
      },
      {
        heading: "Data Security",
        paragraphs: [
          "We take reasonable measures to protect the information shared with us from unauthorised access, misuse or disclosure.",
          "However, no method of online transmission or electronic storage can be guaranteed to be completely secure.",
        ],
      },
      {
        heading: "Third-Party Services",
        paragraphs: [
          "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of those external websites.",
        ],
      },
      {
        heading: "Contact Us",
        paragraphs: [
          "If you have questions about this Privacy Policy or the information we hold about you, please contact us.",
          `Email: ${storeEmail}`,
        ],
      },
    ],
  },

  "/terms": {
    label: "PLEASE READ CAREFULLY",
    title: "Terms & Conditions",
    intro:
      "Welcome to Shadruchulu. By accessing or using our website, browsing our products or placing an order, you agree to the terms and conditions mentioned below.",
    sections: [
      {
        heading: "1. General",
        paragraphs: [
          "This website is operated by Shadruchulu. Throughout the website, the terms 'we', 'us' and 'our' refer to Shadruchulu.",
          "We reserve the right to update, modify or change these terms at any time. Continued use of the website after such changes indicates acceptance of the updated terms.",
        ],
      },
      {
        heading: "2. Products & Descriptions",
        paragraphs: [
          "We make reasonable efforts to display our products, descriptions, ingredients and images as accurately as possible.",
          "Actual product appearance, colour, texture and packaging may vary slightly due to natural ingredients, preparation methods and photography.",
          "Customers are advised to review the product description and ingredient information before placing an order.",
        ],
      },
      {
        heading: "3. Pricing & Availability",
        paragraphs: [
          "All product prices are displayed on the website in Indian Rupees (INR), unless stated otherwise.",
          "Prices, offers and product availability may change without prior notice.",
          "The applicable price at the time of order confirmation will be considered for that purchase.",
        ],
      },
      {
        heading: "4. Orders & Payments",
        paragraphs: [
          "All orders placed through the website are subject to acceptance and product availability.",
          "Customers are responsible for providing accurate contact, billing and delivery information.",
          "An order may be cancelled or declined if there are issues with payment, incorrect information, product availability or suspected fraudulent activity.",
        ],
      },
      {
        heading: "5. Shipping & Delivery",
        paragraphs: [
          "Orders will be shipped to the delivery address provided during checkout.",
          "Delivery timelines are estimates and may vary depending on location, courier availability, weather conditions and other circumstances.",
          "For more information, please refer to our Shipping Information page.",
        ],
      },
      {
        heading: "6. Cancellations, Returns & Refunds",
        paragraphs: [
          "Requests for order cancellation must be made as early as possible. Cancellation may not be possible once an order has been dispatched.",
          "Returns and refunds are handled according to our Returns & Refunds policy, subject to applicable consumer protection laws.",
          "Food products may be subject to specific hygiene and safety restrictions.",
        ],
      },
      {
        heading: "7. Product Storage & Consumption",
        paragraphs: [
          "Customers should follow the storage instructions mentioned on the product packaging.",
          "Please check the product label, ingredients, allergen information and best-before details before consumption.",
          "Customers should not consume products if the packaging appears damaged, tampered with or unsuitable.",
        ],
      },
      {
        heading: "8. Intellectual Property",
        paragraphs: [
          "All website content, including the Shadruchulu name, logo, product descriptions, photographs, graphics and design elements, belongs to Shadruchulu or its respective owners.",
          "No content may be copied, reproduced or commercially used without prior written permission.",
        ],
      },
      {
        heading: "9. Limitation of Liability",
        paragraphs: [
          "We make reasonable efforts to keep the website information accurate and the services available.",
          "To the extent permitted by applicable law, Shadruchulu shall not be responsible for indirect losses arising from temporary website interruptions, third-party service failures or circumstances beyond our reasonable control.",
          "Nothing in these terms is intended to exclude rights or remedies that cannot legally be excluded under applicable law.",
        ],
      },
      {
        heading: "10. Governing Law",
        paragraphs: [
          "These terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of the competent courts in accordance with applicable law.",
        ],
      },
      {
        heading: "11. Contact Information",
        paragraphs: [
          "For questions or assistance regarding these Terms & Conditions, please contact us.",
          `Email: ${storeEmail}`,
          `Phone: ${storePhone}`,
        ],
      },
    ],
  },
};

function InfoPage({ notFound = false }) {
  const location = useLocation();

  // Scroll to top whenever the information page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  const page = pageContent[location.pathname];

  if (notFound || !page) {
    return (
      <>
        <Navbar />

        <main className="min-h-[55vh] bg-[#FAF5EB] px-5 py-24 text-center">
          <h1 className="font-serif text-4xl text-[#33251F]">
            Page Not Found
          </h1>

          <p className="mt-5 text-sm text-[#76675D]">
            The page you are looking for does not exist.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex bg-[#8E2922] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#702019]"
          >
            Back to Home
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF5EB]">
        {/* Page Header */}
        <section className="border-b border-[#E8DCCB] bg-[#F3EBDD] px-5 py-16 text-center sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8E2922]">
            SHADRUCHULU · {page.label}
          </p>

          <h1 className="mt-5 font-serif text-4xl text-[#33251F] sm:text-5xl">
            {page.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#76675D] sm:text-base">
            {page.intro}
          </p>

          <div className="mt-7 flex justify-center gap-2 text-xs text-[#8A7A6E]">
            <Link to="/" className="hover:text-[#8E2922]">
              Home
            </Link>

            <span>/</span>

            <span className="text-[#8E2922]">
              {page.title}
            </span>
          </div>
        </section>

        {/* Page Content */}
        <section className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
          {page.sections.map((section) => (
            <article
              key={section.heading}
              className="mb-10 border-b border-[#E8DCCB] pb-9 last:border-0"
            >
              <h2 className="font-serif text-2xl text-[#33251F] sm:text-3xl">
                {section.heading}
              </h2>

              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-8 text-[#76675D] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}

          {/* Contact Support */}
          <div className="mt-10 border-t border-[#E8DCCB] pt-8">
            <p className="text-sm leading-7 text-[#76675D]">
              Need more assistance? Visit our{" "}
              <Link
                to="/contact"
                className="font-semibold text-[#8E2922] underline underline-offset-4"
              >
                Contact Us
              </Link>{" "}
              page or email us at{" "}
              <a
                href={`mailto:${storeEmail}`}
                className="font-semibold text-[#8E2922] underline underline-offset-4"
              >
                {storeEmail}
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default InfoPage;
