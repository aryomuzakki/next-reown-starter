import ContextProvider from "@/context/reown";
import { headers } from "next/headers";
import type { ReactNode } from "react";

export default async function ReownLayout({ children }: { children: ReactNode }) {

  const headersObj = await headers();
  const cookiesStr = headersObj.get("cookie");

  return (
    <ContextProvider cookies={cookiesStr}>
      {children}
    </ContextProvider>
  )
}