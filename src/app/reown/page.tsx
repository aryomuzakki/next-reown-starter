"use client"

import { ReownInfoList } from "@/components/reown-info-list";
import { Button } from "@/components/ui/button";
import { shortenAddress } from "@/utils/shorten-address";
import { AppKitButton, useAppKit, useAppKitAccount, useDisconnect } from "@reown/appkit/react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

export default function ReownPage() {
  const { address, isConnected } = useAppKitAccount();
  const { open } = useAppKit();

  const { disconnect } = useDisconnect();

  return (
    <div className="grid gap-4">
      <div className="">
        <Button variant={"ghost"} asChild>
          <Link href="/">
            <ArrowLeftIcon />
            Back
          </Link>
        </Button>
      </div>

      <h2 className="text-lg font-semibold">
        ReownPage
      </h2>

      <div className="flex gap-4">
        <Button onClick={() => {
          open({ view: "Connect" });
        }}>
          Connect Wallet
        </Button>

        {(isConnected && address) && <Button onClick={() => {
          open();
        }}>
          Open Modal for
          <span className="font-light text-background/80">
            {shortenAddress(address)}
          </span>
        </Button>}

        {isConnected && <Button onClick={() => {
          disconnect();
        }}>
          Disconnect
        </Button>}
      </div>

      <div className="">
        <AppKitButton />
      </div>

      <div className="">
        <ReownInfoList />
      </div>
    </div>
  )
}