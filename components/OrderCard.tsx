"use client";

import type { Order } from "../lib/store";
import { useAppStore } from "../lib/store";
import {toast} from "sonner";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Props = {
  order: Order;
};

export default function OrderCard({ order }: Props) {
  const { actions } = useAppStore();

  const itemName = actions.getItemName(order.itemId);
  const pickup = actions.getLocationName(order.pickupLocationId);
  const drop = actions.getLocationName(order.dropLocationId);
  const partner = actions.getPartnerName(order.assignedPartnerId);

  function handleAdvance() {
    const res = actions.advanceOrderStatus(order.orderId);
    if (!res.success) {
      toast.error(res.error ?? "Cannot advance status");
    }
  }

  const isDelivered = order.status === "Delivered";

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg">{itemName}</CardTitle>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            Qty: {order.quantity}
          </Badge>
          <Badge variant={isDelivered ? "outline" : "default"}>
            {order.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            <span className="font-medium text-foreground">Pickup:</span>{" "}
            {pickup}
          </p>
          <p>
            <span className="font-medium text-foreground">Drop:</span>{" "}
            {drop}
          </p>
          <p>
            <span className="font-medium text-foreground">Partner:</span>{" "}
            {partner}
          </p>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleAdvance}
            disabled={isDelivered}
            variant={isDelivered ? "secondary" : "default"}
          >
            Advance Status
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
