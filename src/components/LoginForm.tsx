import { actions, isInputError } from "astro:actions";
import { createSignal } from "solid-js";
import {
  TextField,
  TextFieldErrorMessage,
  TextFieldLabel,
  TextFieldRoot,
} from "./ui/textfield";
import { Button } from "./ui/button";

export default function LoginForm({ isRegister = false }) {
  const [error, setError] = createSignal<any>();
  const [loading, setLoading] = createSignal(false);

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setLoading(true);
    setError();

    const formData = new FormData(e.target as HTMLFormElement);

    try {
      let result;
      if (isRegister) {
        result = await actions.register(formData);
      } else {
        result = await actions.login(formData);
      }

      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        const queryParams = new URLSearchParams(document.location.search);

        window.location.href = queryParams.get("f") || "/app";
      }
    } catch (err: any) {
      setError(err.message || isRegister ? "Register failed" : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      class="mt-8 space-y-6"
      action={actions.login}
      onSubmit={handleSubmit}
      method="post"
    >
      {!isInputError(error()) && (
        <div class="text-red-500 text-sm">{error()?.message}</div>
      )}

      <TextFieldRoot
        validationState={error()?.fields?.email ? "invalid" : "valid"}
      >
        <TextFieldLabel>Email</TextFieldLabel>
        <TextField type="email" name="email" placeholder="Email" required />
        <TextFieldErrorMessage>{error().fields.email}</TextFieldErrorMessage>
      </TextFieldRoot>

      <TextFieldRoot
        validationState={error()?.fields?.password ? "invalid" : "valid"}
      >
        <TextFieldLabel>Password</TextFieldLabel>
        <TextField
          type="password"
          name="password"
          placeholder="Password"
          required
        />
        <TextFieldErrorMessage>{error().fields.password}</TextFieldErrorMessage>
      </TextFieldRoot>
      {isRegister && (
        <TextFieldRoot
          validationState={error()?.fields?.password2 ? "invalid" : "valid"}
        >
          <TextFieldLabel>Confirm Password</TextFieldLabel>
          <TextField
            type="password"
            name="password2"
            placeholder="Confirm Password"
            required
          />
          <TextFieldErrorMessage>
            {error().fields.password2}
          </TextFieldErrorMessage>
        </TextFieldRoot>
      )}

      <Button type="submit" class="w-full" disabled={loading()}>
        {isRegister
          ? loading()
            ? "Registering..."
            : "Register"
          : loading()
            ? "Logging in..."
            : "Login"}
      </Button>
    </form>
  );
}
