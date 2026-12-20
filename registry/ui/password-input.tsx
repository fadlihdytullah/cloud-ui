"use client"

import { useState, type ComponentProps } from "react"
import { CheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

function PasswordInput({ className, disabled, ...props }: Omit<ComponentProps<typeof InputGroupInput>, "type" | "className"> & { className?: string }) {
  const [visible, setVisible] = useState(false)
  return (
    <InputGroup data-slot="password-input" role={undefined} className={className}>
      <InputGroupInput
        type={visible ? "text" : "password"}
        disabled={disabled}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        {...props}
      />
      <Button
        variant="ghost"
        size="sm"
        disabled={disabled}
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((shown) => !shown)}
        className="mr-0.5 shrink-0"
      >
        {visible ? "Hide" : "Show"}
      </Button>
    </InputGroup>
  )
}

type PasswordRule = { label: string; test: (value: string) => boolean }

const passwordRules: PasswordRule[] = [
  { label: "At least 10 characters", test: (value) => value.length >= 10 },
  { label: "One uppercase letter, number, or symbol", test: (value) => /[A-Z0-9]|[^A-Za-z0-9\s]/.test(value) },
]

/** Rules the password must meet. The server must check the same rules; this list only guides the user. */
function PasswordRules({ value, rules = passwordRules, className }: { value: string; rules?: PasswordRule[]; className?: string }) {
  return (
    <ul data-slot="password-rules" className={cn("flex flex-col gap-1", className)}>
      {rules.map((rule) => {
        const met = value ? rule.test(value) : undefined
        return (
          <li key={rule.label} data-met={met} className="flex items-start gap-1.5 text-xs text-muted-foreground data-[met=true]:text-foreground">
            <span aria-hidden className="grid size-4 shrink-0 place-items-center">
              {met === undefined ? (
                <span className="size-1 rounded-full bg-current" />
              ) : met ? (
                <CheckIcon className="size-3.5 text-success" />
              ) : (
                <XIcon className="size-3.5" />
              )}
            </span>
            <span className="text-pretty">
              {met !== undefined && <span className="sr-only">{met ? "Met: " : "Not met: "}</span>}
              {rule.label}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/** 0 for empty, then 1 weak, 2 fair, 3 good, 4 strong. */
function passwordStrength(value: string) {
  if (!value) return 0
  // ponytail: length and character variety only; use zxcvbn when common words and leaked passwords matter.
  if (value.length < 10 || /^(.)\1*$/.test(value)) return 1
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((kind) => kind.test(value)).length
  const points = Number(value.length >= 10) + Number(kinds >= 2) + Number(kinds >= 3) + Number(value.length >= 14 || kinds === 4)
  return Math.max(1, points)
}

const levels = [
  { label: "", bar: "" },
  { label: "Weak", bar: "bg-destructive" },
  { label: "Fair", bar: "bg-warning" },
  { label: "Good", bar: "bg-success" },
  { label: "Strong", bar: "bg-success" },
]

function PasswordMeter({ value, className }: { value: string; className?: string }) {
  const score = passwordStrength(value)
  const level = levels[score]
  return (
    <div data-slot="password-meter" className={cn("flex items-center gap-3", className)}>
      <div
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={score}
        aria-valuetext={level.label || "No password yet"}
        className="grid flex-1 grid-cols-4 gap-1"
      >
        {[1, 2, 3, 4].map((step) => (
          <span key={step} className={cn("h-1 rounded-full bg-foreground/10 transition-colors duration-150", step <= score && level.bar)} />
        ))}
      </div>
      <span aria-hidden className="w-11 text-right text-xs font-medium text-muted-foreground">
        {level.label}
      </span>
    </div>
  )
}

export { PasswordInput, PasswordMeter, PasswordRules, passwordRules, passwordStrength, type PasswordRule }
