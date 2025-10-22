"use client";

import * as React from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PaymentMethod } from "@/components/PaymentSelector";

function titleCase(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function ConnectButton({
  provider,
  defaultConnected = false,
}: {
  provider: PaymentMethod;
  defaultConnected?: boolean;
}) {
  const [connected, setConnected] = React.useState<boolean>(defaultConnected);

  const mutation = useMutation({
    mutationFn: async () => {
      const action = connected ? "disconnect" : "connect";
      const res = await fetch(`/api/merchant/connect/${provider}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to update connection");
      }
      return data as { success: boolean };
    },
    onSuccess: () => setConnected((prev) => !prev),
  });

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() => mutation.mutate()}
        disabled={mutation.isPending}
        variant={connected ? "secondary" : "default"}
      >
        {mutation.isPending ? "Please wait..." : connected ? `Disconnect ${titleCase(provider)}` : `Connect ${titleCase(provider)}`}
      </Button>
      {connected ? (
        <Badge className="bg-green-600 text-white hover:bg-green-600">Connected</Badge>
      ) : (
        <Badge variant="secondary">Not connected</Badge>
      )}
    </div>
  );
}

export default ConnectButton;
