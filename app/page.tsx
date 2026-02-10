"use client";

import Link from "next/link";
import { useAppStore } from "../lib/store";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { state } = useAppStore();

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto space-y-6">
       
        <div>
          <h1 className="text-3xl font-bold">SwiftCart Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Quick overview and navigation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/items">
            <Card className="hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {state.items.length}
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/orders">
            <Card className="hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {state.orders.length}
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/partners">
            <Card className="hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  Partners
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {state.partners.length}
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>

          <CardContent>
            {state.orders.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No orders yet — create one from the Items page.
              </p>
            ) : (
              <ul className="space-y-4">
                {state.orders
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((o) => (
                    <li
                      key={o.orderId}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <div className="font-medium">{o.orderId}</div>
                        <div className="text-sm text-muted-foreground">
                          {o.quantity} ×{" "}
                          {state.items.find(
                            (i) => i.id === o.itemId
                          )?.name ?? o.itemId}
                        </div>
                      </div>

                      <Badge variant="secondary">
                        {o.status}
                      </Badge>
                    </li>
                  ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
