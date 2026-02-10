"use client";

import { useAppStore } from "../../lib/store";
import OrderCard from "../../components/OrderCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function OrdersPage() {
  const { state } = useAppStore();

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage delivery orders
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>All Orders</CardTitle>
          </CardHeader>

          <CardContent>
            {state.orders.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No orders yet. Create one from the Items page.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.orders.map((order) => (
                  <OrderCard
                    key={order.orderId}
                    order={order}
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
