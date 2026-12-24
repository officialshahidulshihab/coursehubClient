"use client";

import {
  Button,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  InputGroup,
  Label,
  Link,
  TextField,
} from "@heroui/react";
import { useState } from "react";
import Image from "next/image";
import Feature from "@/components/shared/Feature";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const user = Object.fromEntries(formData.entries());
      const { data, error } = await authClient.signIn.email({
        ...user,
        callbackURL:'/'
      });
  
      if(data){
          toast.success("Account logged In successfully!");
      }
  
      if(error){
          toast.error(error.message);
      }
    };

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm lg:grid-cols-2">

          {/* Left */}
          <div className="relative hidden min-h-[620px] lg:block">
            <Image
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85"
              alt="Workspace"
              width={1200}
              height={1200}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#0F172A]/75" />

            <div className="relative flex h-full flex-col justify-between p-10">

              <div className="flex items-center gap-2 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] font-bold">
                  C
                </div>

                <span className="text-lg font-semibold">
                  CourseHub
                </span>
              </div>

              <div className="max-w-md text-white">
                <p className="text-sm font-medium text-[#93C5FD]">
                  Welcome back
                </p>

                <h1 className="mt-4 text-4xl font-semibold leading-tight">
                  Continue learning.
                  <span className="block text-[#93C5FD]">
                    Keep building.
                  </span>
                </h1>

                <p className="mt-5 text-base leading-7 text-[#CBD5E1]">
                  Sign in to access your courses, continue your learning
                  progress, and manage your CourseHub account.
                </p>

                <div className="mt-8 space-y-4">
                  <Feature text="Access your enrolled courses" />
                  <Feature text="Continue where you left off" />
                  <Feature text="Track your learning progress" />
                </div>
              </div>

              <p className="text-sm text-[#94A3B8]">
                Practical learning for serious careers.
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
            <div className="w-full max-w-md">

              {/* Mobile Logo */}
              <div className="mb-8 flex items-center gap-2 lg:hidden">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] font-bold text-white">
                  C
                </div>

                <span className="text-lg font-semibold text-[#0F172A]">
                  CourseHub
                </span>
              </div>

              {/* Heading */}
              <div>
                <p className="text-sm font-medium text-[#2563EB]">
                  Welcome back
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Sign in to CourseHub
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  Sign in to continue learning and access your courses.
                </p>
              </div>

              {/* Form */}
              <Form
                className="my-5 w-full"
                onSubmit={onSubmit}
              >
                <Fieldset>
                  <FieldGroup>

                    {/* Email */}
                    <TextField
                      isRequired
                      name="email"
                      type="email"
                    >
                      <Label>Email</Label>
                      <Input placeholder="you@example.com" />
                      <FieldError />
                    </TextField>

                    {/* Password */}
                    <TextField
                      isRequired
                      name="password"
                      type={showPassword ? "text" : "password"}
                    >
                      <Label>Password</Label>

                      <InputGroup>
                        <InputGroup.Input
                          placeholder="Enter your password"
                        />

                        <InputGroup.Suffix className="pe-0">
                          <Button
                            isIconOnly
                            aria-label={
                              showPassword
                                ? "Hide password"
                                : "Show password"
                            }
                            size="sm"
                            variant="ghost"
                            onPress={() =>
                              setShowPassword(!showPassword)
                            }
                          >
                            {showPassword ? (
                              <BsEye className="size-4" />
                            ) : (
                              <BsEyeSlash className="size-4" />
                            )}
                          </Button>
                        </InputGroup.Suffix>
                      </InputGroup>

                      <FieldError />
                    </TextField>

                  </FieldGroup>

                  <Fieldset.Actions>
                    <Button
                      className="w-full rounded-none"
                      type="submit"
                    >
                      Sign In
                    </Button>
                  </Fieldset.Actions>
                </Fieldset>
              </Form>

              <p className="mt-7 text-center text-sm text-[#64748B]">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="text-[#2563EB]"
                >
                  Create an account
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignInPage;