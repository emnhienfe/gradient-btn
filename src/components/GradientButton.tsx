"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import styles from "@/styles/modules/Button.module.css";

interface GradientButtonProps {
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className,
  onClick,
  disabled = false,
}) => {
  const buttonClasses = cn(styles.gradientButton, styles[variant], className);

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <Button
      className={cn(buttonClasses, sizeClasses[size])}
      disabled={disabled}
      variant="ghost"
      onClick={onClick}
    >
      {children}
    </Button>
  );
};
