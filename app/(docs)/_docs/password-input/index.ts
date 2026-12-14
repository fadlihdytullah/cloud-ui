import type { ComponentDoc } from "../types"
import PasswordCustomRules from "./custom-rules"
import PasswordRulesOnly from "./rules"
import PasswordSignIn from "./sign-in"
import PasswordSignUp from "./sign-up"

export const passwordInput: ComponentDoc = {
  usage: `<Field>
  <FieldLabel>New password</FieldLabel>
  <PasswordInput autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
  <PasswordMeter value={password} />
  <PasswordRules value={password} />
</Field>`,
  examples: [
    { slug: "sign-up", title: "New password", Component: PasswordSignUp },
    { slug: "sign-in", title: "Sign in", description: "Just the field and its Show/Hide toggle.", Component: PasswordSignIn },
    { slug: "rules", title: "Rules only", description: "Each rule turns into a tick as it is met.", Component: PasswordRulesOnly },
    { slug: "custom-rules", title: "Custom rules", description: "Pass your own rules when the server checks different ones.", Component: PasswordCustomRules },
  ],
  api: [
    {
      name: "PasswordInput",
      base: "https://base-ui.com/react/components/input",
      rows: [
        ["type", "never", "", "Not accepted. The Show/Hide toggle switches between password and text."],
        ["autoComplete", `"current-password" | "new-password"`, "", "Tells password managers whether to fill or generate."],
        ["disabled", "boolean", "false", "Disables the input and its toggle."],
        ["className", "string", "", "Styles the bordered box around the input and the toggle, so width works as on Input. Every other prop, including ref, goes to the inner input."],
      ],
    },
    {
      name: "PasswordRules",
      rows: [
        ["value", "string", "", "The current password."],
        ["rules", "{ label: string; test: (value) => boolean }[]", "passwordRules", "At least 10 characters, and one uppercase letter, number or symbol."],
      ],
    },
    { name: "PasswordMeter", rows: [["value", "string", "", "The current password. Scored 0 to 4 by passwordStrength."]] },
    { name: "passwordStrength", rows: [["(value)", "0 | 1 | 2 | 3 | 4", "", "Empty, weak, fair, good, strong. Length and character variety only."]] },
  ],
  dos: [
    "Use PasswordInput for every password field.",
    "Show PasswordRules on new-password fields, before the user submits.",
    "Check the same rules on the server; the list only guides the user.",
  ],
  donts: [
    "Don't wait for submit to say a password is too short; show the rules while they type.",
    "Don't block paste; password managers rely on it.",
    "Don't treat the meter as a security check. It doesn't know leaked passwords.",
  ],
  accessibility: [
    "The toggle is a real button labelled Show password or Hide password.",
    "PasswordMeter is a meter with a text value such as Weak or Strong.",
    "Each rule reads as Met or Not met to screen readers.",
  ],
}
