
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="top"
      className="bg-[#291D19] px-5 pb-8 pt-16 text-[#FAF5EB]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand Section */}
        <div className="lg:col-span-2">

          <Link
            to="/"
            className="font-serif text-3xl font-bold tracking-wide"
          >
            SHADRUCHULU
            <span className="text-[#D5A34D]">.</span>
          </Link>

          <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#D5A34D]">
            Authentic Andhra Flavours
          </p>

          <p className="mt-7 max-w-sm text-sm leading-7 text-white/60">
            Bringing the authentic taste of Andhra kitchens
            to your home. Crafted with traditional recipes,
            quality ingredients and a whole lot of love.
          </p>

          {/* Social Links */}
          <div className="mt-7 flex gap-3">

            <a
              href="https://www.instagram.com/shadruchulu/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-xs font-bold transition duration-300 hover:border-[#D5A34D] hover:bg-[#8E2922]"
            >
              IG
            </a>

            <a
              href="https://www.facebook.com/shadruchulu/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-lg font-bold transition duration-300 hover:border-[#D5A34D] hover:bg-[#8E2922]"
            >
              f
            </a>

          </div>

          {/* Contact Information */}
          <div className="mt-9 space-y-4">

            <h3 className="font-serif text-lg">
              Get in Touch
            </h3>

            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 text-sm text-white/60 transition hover:text-[#D5A34D]"
            >
              <Phone size={15} />
              +91 98765 43210
            </a>

            <a
              href="mailto:hello@shadruchulu.com"
              className="flex items-center gap-3 text-sm text-white/60 transition hover:text-[#D5A34D]"
            >
              <Mail size={15} />
              hello@shadruchulu.com
            </a>

            <div className="flex items-start gap-3 text-sm leading-6 text-white/60">
              <MapPin size={15} className="mt-1 shrink-0" />
              <span>
                Vijayawada, Andhra Pradesh,
                India - 520001
              </span>
            </div>

          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-7 font-serif text-xl">
            Explore
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">

            <Link to="/" className="transition hover:text-[#D5A34D]">
              Home
            </Link>

            <Link to="/shop" className="transition hover:text-[#D5A34D]">
              Shop All
            </Link>

            <Link
              to="/shop?category=veg"
              className="transition hover:text-[#D5A34D]"
            >
              Veg Pickles
            </Link>

            <Link
              to="/shop?category=non-veg"
              className="transition hover:text-[#D5A34D]"
            >
              Non-Veg Pickles
            </Link>

            <Link to="/about" className="transition hover:text-[#D5A34D]">
              Our Story
            </Link>

            <Link to="/account" className="transition hover:text-[#D5A34D]">
              My Account
            </Link>

            <Link to="/cart" className="transition hover:text-[#D5A34D]">
              Shopping Cart
            </Link>

          </div>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="mb-7 font-serif text-xl">
            Customer Care
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">

            <Link to="/contact" className="transition hover:text-[#D5A34D]">
              Contact Us
            </Link>

            <Link to="/shipping" className="transition hover:text-[#D5A34D]">
              Shipping Information
            </Link>

            <Link to="/returns" className="transition hover:text-[#D5A34D]">
              Returns & Refunds
            </Link>

            <Link to="/privacy" className="transition hover:text-[#D5A34D]">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-[#D5A34D]">
              Terms & Conditions
            </Link>

          </div>

          {/* Support Timing */}
          <div className="mt-9 border-t border-white/15 pt-5">
            <p className="text-xs uppercase tracking-widest text-[#D5A34D]">
              Support Hours
            </p>

            <p className="mt-3 text-sm leading-6 text-white/60">
              Monday – Saturday
              <br />
              9:00 AM – 6:00 PM
            </p>
          </div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 pt-7 text-xs text-white/50 sm:flex-row sm:items-center">

        <p>
          © {new Date().getFullYear()} Shadruchulu.
          All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-5">

          <Link
            to="/privacy"
            className="transition hover:text-white"
          >
            Privacy
          </Link>

          <Link
            to="/terms"
            className="transition hover:text-white"
          >
            Terms
          </Link>

          <button
            type="button"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            Back to top
            <ArrowUpRight size={14} />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
