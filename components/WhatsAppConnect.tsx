"use client";
import { MessageCircle, ExternalLink, QrCode } from "lucide-react";
import { Card } from "@/components/ui/card";

export function WhatsAppConnect() {
  return (
    <Card className="border-border/50 bg-card shadow-sm cursor-pointer hover:bg-muted/50 transition">
      <div className="p-5 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <MessageCircle className="text-[#25D366] w-5 h-5" />
            <h3 className="text-base font-semibold text-foreground tracking-tight">
              Conecta con Lexi
            </h3>
          </div>
          <p className="text-sm text-muted-foreground mr-6">
            Inicia tu simulador en WhatsApp para recibir tu primera misión.
          </p>
        </div>
        <div className="flex flex-col items-end gap-3 text-muted-foreground">
          <ExternalLink size={20} />
          <QrCode size={20} />
        </div>
      </div>
    </Card>
  );
}
