import { useLayoutEffect, useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { useToast } from "heroui-native/toast";

import { bindHapticsToast } from "@/lib/haptics";
import { createQueryClient } from "@/lib/query-client";

type AppProvidersProps = {
  children: ReactNode;
};

function HapticsToastBridge() {
  const { toast } = useToast();
  useLayoutEffect(() => bindHapticsToast(toast.show), [toast.show]);
  return null;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <HapticsToastBridge />
      {children}
    </QueryClientProvider>
  );
}
