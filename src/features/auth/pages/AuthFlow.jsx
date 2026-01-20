import React, { useState } from "react";
import styles from "./AuthFlow.module.css";
import MobileStep from "../components/MobileStep";

const STEPS = {
  MOBILE: "MOBILE",
  OTP: "OTP",
  ONBOARDING: "ONBOARDING",
  HOME: "HOME",
};

const AuthFlow = () => {
  const [step, setStep] = useState(STEPS.MOBILE);

  if (step === STEPS.MOBILE) return <MobileStep />;
  return null;
};

export default AuthFlow;
