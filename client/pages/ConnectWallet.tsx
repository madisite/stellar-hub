import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Wallet, Smartphone, Key } from "lucide-react";

const ConnectWallet: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-nft-bg1 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Connect Wallet</CardTitle>
          <CardDescription>Choose a wallet to connect to Stellar Hub.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <Button variant="secondary" className="w-full flex items-center justify-center gap-3 px-4 py-3">
              <Wallet className="w-5 h-5" />
              <span>Metamask</span>
            </Button>

            <Button variant="secondary" className="w-full flex items-center justify-center gap-3 px-4 py-3">
              <Smartphone className="w-5 h-5" />
              <span>WalletConnect</span>
            </Button>

            <div className="flex items-center gap-2">
              <Separator className="flex-1" />
              <span className="text-nft-neutral-40 text-sm">or</span>
              <Separator className="flex-1" />
            </div>

            <Button variant="ghost" className="w-full flex items-center justify-center gap-3 px-4 py-3">
              <Key className="w-5 h-5" />
              <span>Connect with Private Key</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConnectWallet;
