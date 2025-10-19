import { actions } from "astro:actions";
import { Button } from "./ui/button";

export const LogoutButton = () => {
  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    await actions.logout(new FormData());
  };

  return (
    <form action={actions.logout} onSubmit={handleSubmit} method="post">
      <Button type="submit">Logout</Button>
    </form>
  );
};
