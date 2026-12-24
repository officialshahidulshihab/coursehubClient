"use client";

import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  InputGroup,
  Label,
  Link,
  TextArea,
  TextField,
} from "@heroui/react";
import {
  FiArrowRight,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import { useState } from "react";
import Image from "next/image";
import Feature from "@/components/shared/Feature";
import { CiFloppyDisk } from "react-icons/ci";
import { IoCreate } from "react-icons/io5";
import { MdCreate } from "react-icons/md";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());
    const { data, error } = await authClient.signUp.email({
      ...user,
    });

    if(data){
        toast.success("Account created successfully!");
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

                <span className="text-lg font-semibold">CourseHub</span>
              </div>

              <div className="max-w-md text-white">
                <p className="text-sm font-medium text-[#93C5FD]">
                  Start your learning journey
                </p>

                <h1 className="mt-4 text-4xl font-semibold leading-tight">
                  Learn practical skills.
                  <span className="block text-[#93C5FD]">
                    Build your future.
                  </span>
                </h1>

                <p className="mt-5 text-base leading-7 text-[#CBD5E1]">
                  Create your CourseHub account and explore structured courses
                  designed around practical, career-focused skills.
                </p>

                <div className="mt-8 space-y-4">
                  <Feature text="Structured practical courses" />
                  <Feature text="Learn at your own pace" />
                  <Feature text="Build skills that matter" />
                </div>
              </div>

              <p className="text-sm text-[#94A3B8]">
                Your account starts as a student account.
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
                  Create your account
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Get started with CourseHub
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  Create your student account to browse courses and start
                  learning.
                </p>
              </div>

              {/* Form */}
              <Form className="w-full  my-5" onSubmit={onSubmit}>
                <Fieldset>
                  <FieldGroup>
                    <TextField
                      isRequired
                      name="name"
                      validate={(value) => {
                        if (value.length < 3) {
                          return "Name must be at least 3 characters";
                        }
                        return null;
                      }}
                    >
                      <Label>Name</Label>
                      <Input placeholder="John Doe" />
                      <FieldError />
                    </TextField>
                    <TextField type="url" name="image">
                      <Label>Image</Label>
                      <Input placeholder="provide a valid image link" />
                      <FieldError />
                    </TextField>
                    <TextField isRequired name="email" type="email">
                      <Label>Email</Label>
                      <Input placeholder="john@example.com" />
                      <FieldError />
                    </TextField>
                    <TextField
                      isRequired
                      minLength={8}
                      name="password"
                      type={showPassword ? "text" : "password"}
                      validate={(value) => {
                        if (value.length < 8) {
                          return "Password must be at least 8 characters";
                        }

                        if (!/[A-Z]/.test(value)) {
                          return "Password must contain at least one uppercase letter";
                        }

                        if (!/[0-9]/.test(value)) {
                          return "Password must contain at least one number";
                        }

                        return null;
                      }}
                    >
                      <Label>Password</Label>

                      <InputGroup>
                        <InputGroup.Input placeholder="Enter your password" />

                        <InputGroup.Suffix className="pe-0">
                          <Button
                            isIconOnly
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            size="sm"
                            variant="ghost"
                            onPress={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <BsEye className="size-4" />
                            ) : (
                              <BsEyeSlash className="size-4" />
                            )}
                          </Button>
                        </InputGroup.Suffix>
                      </InputGroup>

                      <Description>
                        Must be at least 8 characters with 1 uppercase and 1
                        number
                      </Description>

                      <FieldError />
                    </TextField>
                  </FieldGroup>
                  <Fieldset.Actions>
                    <Button className={"w-full rounded-none"} type="submit">
                      Create Student Account
                    </Button>
                  </Fieldset.Actions>
                </Fieldset>
              </Form>

              <p className="mt-7 text-center text-sm text-[#64748B]">
                Already have an account?{" "}
                <Link href="/signin" className="text-[#2563EB]">
                  Sign in
                </Link>
              </p>

              <p className="mt-6 text-center text-xs leading-5 text-[#94A3B8]">
                Your account will be created as a student account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignUpPage;
