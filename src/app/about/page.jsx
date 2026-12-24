import Image from "next/image";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiCode,
  FiLayers,
  FiUsers,
} from "react-icons/fi";

const principles = [
  {
    icon: <FiCode />,
    title: "Practical skills",
    description:
      "Courses focus on skills that can be applied to real software, product, and analytics work.",
  },
  {
    icon: <FiLayers />,
    title: "Structured learning",
    description:
      "Clear curriculum, focused lessons, and practical progression help learners move forward without unnecessary complexity.",
  },
  {
    icon: <FiUsers />,
    title: "Built for serious learners",
    description:
      "CourseHub is designed for students, developers, designers, and professionals who want measurable progress.",
  },
];

const learnerSteps = [
  {
    number: "01",
    title: "Choose your direction",
    description:
      "Explore courses across software engineering, design, analytics, and other practical disciplines.",
  },
  {
    number: "02",
    title: "Learn through structured courses",
    description:
      "Follow focused lessons designed around practical skills rather than disconnected tutorials.",
  },
  {
    number: "03",
    title: "Build your capabilities",
    description:
      "Use what you learn to improve your projects, professional skills, and career opportunities.",
  },
];

const disciplines = [
  "Web Engineering",
  "UI/UX Design",
  "Data Analytics",
  "Cloud & DevOps",
  "Product Strategy",
  "Cybersecurity",
];
const AboutPage = () => {
    return (
          <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">

      {/* Hero */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

            <div>
              <div className="inline-flex items-center rounded-full border border-[#DBEAFE] bg-[#EEF2FF] px-3 py-1.5 text-sm font-medium text-[#2563EB]">
                About CourseHub
              </div>

              <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Learn practical skills.
                <span className="block text-[#2563EB]">
                  Build a better career.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#475569] sm:text-lg">
                CourseHub is a practical learning platform built for people
                who want to develop useful skills through focused courses,
                structured lessons, and career-relevant learning.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Explore Courses
                  <FiArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  className="inline-flex h-11 items-center rounded-lg border border-[#E2E8F0] bg-white px-5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                >
                  How CourseHub Works
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                  alt="Students learning together"
                  width={1200}
                  height={850}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-5 left-5 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-lg sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2563EB]">
                    <FiBookOpen className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Practical learning
                    </p>

                    <p className="mt-0.5 text-sm text-[#64748B]">
                      Focused on real skills
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

            <div>
              <p className="text-sm font-semibold text-[#2563EB]">
                Our approach
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Education should lead somewhere.
              </h2>
            </div>

            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-[#475569]">
                Learning a technology is only useful when you can turn that
                knowledge into something meaningful. CourseHub is designed
                around that idea.
              </p>

              <p className="mt-5 text-base leading-7 text-[#64748B]">
                Instead of overwhelming learners with endless content, we
                focus on organized courses that make it easier to understand
                what to learn, why it matters, and how different skills fit
                together.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                  <p className="text-2xl font-semibold text-[#0F172A]">
                    Practical
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Learning centered around useful skills and real-world
                    applications.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                  <p className="text-2xl font-semibold text-[#0F172A]">
                    Structured
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Clear courses and lessons that give learners a defined
                    path forward.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">
              What we value
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A simpler way to learn useful skills.
            </h2>

            <p className="mt-4 text-base leading-7 text-[#64748B]">
              Every part of CourseHub is designed around clarity, practical
              learning, and helping learners make meaningful progress.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2563EB]">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Disciplines */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">
                Learning areas
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Skills across modern disciplines.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
                Explore focused learning paths covering the technical and
                professional skills modern teams need.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] sm:self-auto"
            >
              Browse courses
              <FiArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((discipline) => (
              <div
                key={discipline}
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-5 py-5"
              >
                <span className="font-medium text-[#0F172A]">
                  {discipline}
                </span>

                <FiArrowRight className="h-4 w-4 text-[#64748B]" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">
              How CourseHub works
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              From choosing a course to building real capability.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {learnerSteps.map((step) => (
              <div key={step.number} className="relative">

                <span className="text-sm font-semibold text-[#2563EB]">
                  {step.number}
                </span>

                <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64748B]">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Trust */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-semibold text-[#2563EB]">
                Why CourseHub
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Less noise. More useful learning.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-[#64748B]">
                The goal is not to collect courses. The goal is to develop
                capabilities that stay useful after the lesson ends.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Focused course structures",
                  "Practical and career-relevant topics",
                  "Clear learning progression",
                  "A consistent learning experience",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <FiCheckCircle className="h-5 w-5 shrink-0 text-[#2563EB]" />

                    <span className="text-sm font-medium text-[#334155]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0F172A] p-7 text-white sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]">
                <FiBookOpen className="h-6 w-6" />
              </div>

              <h3 className="mt-7 text-2xl font-semibold">
                Start learning with purpose.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">
                Find a course that matches where you want to go, follow the
                curriculum, and turn your learning time into practical
                progress.
              </p>

              <button
                type="button"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
              >
                Explore Courses
                <FiArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0F172A]">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 lg:py-20">

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your next skill starts with the right course.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#CBD5E1]">
            Explore CourseHub and find a practical learning path that fits
            your goals.
          </p>

          <button
            type="button"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Browse Courses
            <FiArrowRight className="h-4 w-4" />
          </button>

        </div>
      </section>

    </main>
    );
};

export default AboutPage;