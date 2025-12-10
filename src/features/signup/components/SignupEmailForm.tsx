//* src/features/signup/components/SignupEmailForm.tsx

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSignupForm } from "../hooks/useSignupForm";
import { useDuplicateCheck } from "@/hooks/duplicate-check/useDuplicateCheck";

export default function SignupEmailForm() {
  const {
    form,
    onSubmit,
    // isLoading, error
  } = useSignupForm();

  const duplicateCheck = useDuplicateCheck();

  const handleDuplicateCheck = async (
    attribute: "email" | "username",
    value: string
  ) => {
    if (!value) return;

    try {
      const res = await duplicateCheck.mutateAsync({
        context: "user",
        attribute,
        value,
      });

      const messages = res.payload.errors[attribute];

      if (messages?.length > 0) {
        form.setError(attribute, {
          type: "duplicate",
          message: messages[0],
        });
      } else {
        form.clearErrors(attribute);
      }
    } catch (err) {
      console.error("❌ Error duplicate-check:", err);
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="pt-2 text-foreground-inverse"
    >
      <div className="mb-4">
        <Label htmlFor="name" className="text-foreground-inverse/70">
          Your Name
        </Label>
        <Input
          id="name"
          {...form.register("fullname")}
          aria-invalid={!!form.formState.errors.fullname}
          type="text"
          className="bg-background/10 rounded-[3px]"
        ></Input>
        {form.formState.errors.fullname && (
          <div className="mt-1 bg-destructive text-destructive-foreground px-3 py-2 rounded-sm">
            {form.formState.errors.fullname.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <Label htmlFor="username" className="text-foreground-inverse/70">
          Choose a username
        </Label>
        <Input
          id="username"
          {...form.register("username")}
          onBlur={(e) => handleDuplicateCheck("username", e.target.value)}
          type="text"
          className="bg-background/10 rounded-[3px]"
        ></Input>

        {/* <span className="text-foreground-inverse">codepen.io/username</span> */}
        <span className="text-foreground-inverse">
          codepen.io/{form.watch("username") || "username"}
        </span>

        {form.formState.errors.username && (
          <div className="mt-1 bg-destructive text-destructive-foreground px-3 py-2 rounded-sm">
            {form.formState.errors.username.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <Label htmlFor="email" className="text-foreground-inverse/70">
          Email
        </Label>
        <Input
          id="email"
          {...form.register("email")}
          type="text"
          className="bg-background/10 rounded-[3px]"
          onBlur={(e) => handleDuplicateCheck("email", e.target.value)}
        ></Input>
        {form.formState.errors.email && (
          <div className="mt-1 bg-destructive text-destructive-foreground px-3 py-2 rounded-sm">
            {form.formState.errors.email.message}
          </div>
        )}
      </div>

      <div className="mb-4">
        <Label htmlFor="password" className="text-foreground-inverse/70">
          Choose Password
        </Label>
        <Input
          id="password"
          {...form.register("password")}
          type="password"
          className="bg-background/10 rounded-[3px]"
        ></Input>
        <span className="text-foreground-inverse">Your password must:</span>

        {form.formState.errors.password &&
          form.formState.errors.password.types && (
            <div className="mt-1 bg-destructive text-destructive-foreground px-3 py-2 rounded-sm space-y-1">
              {Object.values(form.formState.errors.password.types).map(
                (err, index) => (
                  <p key={index}>{err as string}</p>
                )
              )}
            </div>
          )}
      </div>

      <ul className="list-disc list-inside text-foreground-inverse ps-3">
        <li>Include an UPPER and lowercase letter</li>
        <li>Include a number</li>
        <li>Include one or more of these special characters: -_</li>
        <li>Be between 8 and 100 characters</li>
      </ul>

      <Button>Submit</Button>
    </form>
  );
}
