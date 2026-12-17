import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "../components/catalog/ui";
import { pageHead } from "../services/api";
export const Route = createFileRoute("/cadastro")({
  head: () => pageHead("Criar conta"),
  component: () => <AuthScreen signup />,
});
