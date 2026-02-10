"use client";

import { useAppStore } from "../lib/store";
import type { Partner } from "../lib/assignPartner";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  partner: Partner;
};

export default function PartnerCard({ partner }: Props) {
  const { state, actions } = useAppStore();

  const locationName = actions.getLocationName(
    partner.currentLocationId
  );

  const assignedOrder = state.orders.find(
    (o) =>
      o.assignedPartnerId === partner.id &&
      o.status !== "Delivered"
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="text-lg">
            {partner.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Location: {locationName}
          </p>
        </div>

        <Badge
          variant={partner.available ? "default" : "destructive"}
        >
          {partner.available ? "Available" : "Busy"}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">

        <div className="text-sm space-y-1">
          <p>
            <span className="font-medium">Max Carry:</span>{" "}
            {partner.maxCarryWeightKg} kg
          </p>
          <p>
            <span className="font-medium">Fragile:</span>{" "}
            {partner.canHandleFragile ? "Yes" : "No"}
          </p>
        </div>

        <div className="text-sm">
          <p className="font-medium mb-1">
            Current Assigned Order
          </p>

          {assignedOrder ? (
            <div className="space-y-1 text-muted-foreground">
              <p>Order ID: {assignedOrder.orderId}</p>
              <p>
                Item:{" "}
                {actions.getItemName(
                  assignedOrder.itemId
                )}
              </p>
              <p>Status: {assignedOrder.status}</p>
            </div>
          ) : (
            <p className="text-muted-foreground">
              None
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
