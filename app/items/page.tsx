"use client";

import React from "react";
import { useAppStore } from "../../lib/store";
import ItemCard from "../../components/ItemCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function ItemsPage() {
  const { state, actions } = useAppStore();

  function handleCreateOrder(args: { itemId: string; quantity: number; dropLocationId: string }) {
    const res = actions.createOrder(args);
    if (!res.success) {
      toast.error(res.error ?? "Failed to create order");
    } else {
      toast.success("Order created: " + res.order?.orderId);
    }
  }

 return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto space-y-6">
      
        <div>
          <h1 className="text-3xl font-bold">Items</h1>
          <p className="text-sm text-muted-foreground">
            Browse items and create delivery orders
          </p>
        </div>

      
        <Card>
          <CardHeader>
            <CardTitle>Available Items</CardTitle>
          </CardHeader>

          <CardContent>
            {state.items.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No items available.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    locations={state.locations}
                    onCreateOrder={handleCreateOrder}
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
