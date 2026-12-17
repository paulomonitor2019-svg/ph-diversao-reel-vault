import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "../components/catalog/ui";
import { pageHead } from "../services/api";
export const Route = createFileRoute("/login")({
  head: () => pageHead("Entrar"),
  component: () => <AuthScreen />,
});
