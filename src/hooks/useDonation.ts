"use client";
import { useState } from "react";
import { getDonationImpact } from "@/lib/utils";

export function useDonation(initialAmount = 500) {
  const [amount, setAmount] = useState(initialAmount);
  const [customAmount, setCustomAmount] = useState("");
  const [isMonthly, setIsMonthly] = useState(false);
  const [program, setProgram] = useState("");

  const effectiveAmount = customAmount ? parseInt(customAmount) || 0 : amount;
  const impact = getDonationImpact(effectiveAmount);

  const selectAmount = (a: number) => {
    setAmount(a);
    setCustomAmount("");
  };

  return {
    amount,
    customAmount,
    isMonthly,
    program,
    effectiveAmount,
    impact,
    setAmount,
    setCustomAmount,
    setIsMonthly,
    setProgram,
    selectAmount,
  };
}
