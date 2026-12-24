import Link from "next/link";
import {
  FiFacebook,
  FiGithub,
  FiInstagram,
  FiMail,
  FiTwitter,
} from "react-icons/fi";
const Footer = () => {
    return (
        <footer className="w-full border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="text-xl font-semibold tracking-tight text-[#0F172A]"
            >
              CourseHub
            </Link>

            <p className="mt-4 text-sm leading-6 text-[#475569]">
              Practical courses taught by industry professionals to help you
              build real-world skills and grow your career.
            </p>

            {/* Social */}
            <div className="mt-5 flex items-center gap-2">
              <Link
                href="#"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <FiFacebook className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <FiInstagram className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <FiTwitter className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]"
              >
                <FiGithub className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Learn
            </h3>

            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/courses"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Browse Courses
                </Link>
              </li>

              <li>
                <Link
                  href="/categories"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Browse Categories
                </Link>
              </li>

              <li>
                <Link
                  href="/student/dashboard"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Student Dashboard
                </Link>
              </li>

              <li>
                <Link
                  href="/instructors"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Become an Instructor
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Support
            </h3>

            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/help"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  href="/faq"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  FAQs
                </Link>
              </li>

              <li>
                <Link
                  href="/refund-policy"
                  className="text-sm text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              Get in touch
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#475569]">
              Have a question about a course, enrollment, or payment? Our
              support team is here to help.
            </p>

            <Link
              href="mailto:hello@coursehub.edu"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <FiMail className="h-4 w-4" />
              hello@coursehub.edu
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#64748B]">
            © 2026 CourseHub. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/privacy"
              className="text-xs text-[#64748B] transition-colors hover:text-[#2563EB]"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-[#64748B] transition-colors hover:text-[#2563EB]"
            >
              Terms
            </Link>

            <Link
              href="/refund-policy"
              className="text-xs text-[#64748B] transition-colors hover:text-[#2563EB]"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
    );
};

export default Footer;