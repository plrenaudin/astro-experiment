import { actions } from "astro:actions";
import { Button } from "./ui/button";

export const LogoutButton = () => {
  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();

    const result = await actions.logout(new FormData());

    if (result?.data?.success) {
      window.location.href = "/";
    }
  };

  return (
    <form onSubmit={handleSubmit} method="post">
      <Button type="submit">Logout</Button>
    </form>
  );
};
