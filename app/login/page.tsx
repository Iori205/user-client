"use client";

import { SignUpForm } from "@/app/_components/SignUpForm";
import { SignUpPassword } from "@/app/_components/SignUpPassword";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(0);
  const StepComponents = [SignUpForm, SignUpPassword][step];

  const [email, setEmail] = useState("");

  const handleNextStep = () => {
    setStep((prev) => prev + 1);
  };

  return (
    <main className="flex gap-12">
      <StepComponents
        email={email}
        setEmail={setEmail}
        handleNextStep={handleNextStep}
      />
      <div>
        <img className="border rounded-lg" src="loginImage.png" />
      </div>
    </main>
  );
}