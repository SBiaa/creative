"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function Sair() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="pn-btn pn-btn--linha"
      onClick={async () => {
        await authClient.signOut();
        router.replace("/entrar");
        router.refresh();
      }}
    >
      Sair
    </button>
  );
}
