"use client";

import { useAppStore } from "../../lib/store";
import PartnerCard from "../../components/PartnerCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PartnersPage() {
  const { state } = useAppStore();

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">SwiftCart Partners</h1>
          <p className="text-sm text-muted-foreground">
            Available partners for campus deliveries
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Partners</CardTitle>
          </CardHeader>

          <CardContent>
            {state.partners.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No delivery partners available.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.partners.map((partner) => (
                  <PartnerCard
                    key={partner.id}
                    partner={partner}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
