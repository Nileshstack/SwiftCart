"use client";

import { useState } from "react";
import type { Item } from "../lib/assignPartner";
import type { Location } from "../lib/store";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type Props = {
  item: Item;
  locations: Location[];
  onCreateOrder: (args: {
    itemId: string;
    quantity: number;
    dropLocationId: string;
  }) => void;
};

export default function ItemCard({ item, locations, onCreateOrder }: Props) {
  const [quantity, setQuantity] = useState<number>(1);
  const [dropLocationId, setDropLocationId] = useState<string>(
    locations[0]?.id ?? ""
  );

  function handleOrder() {
    if (!dropLocationId || quantity < 1) return;

    onCreateOrder({
      itemId: item.id,
      quantity,
      dropLocationId,
    });
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="text-lg">{item.name}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {item.category}
          </p>
          <p className="text-xs text-muted-foreground">
            Pickup: {item.pickupLocationId}
          </p>
        </div>

        <div className="text-right space-y-1">
          <Badge variant="secondary">
            {item.weightKg} kg
          </Badge>
          <div>
            <Badge variant={item.fragile ? "destructive" : "outline"}>
              {item.fragile ? "Fragile" : "Non-fragile"}
            </Badge>
          </div>
        </div>
      </CardHeader>

      
      <CardContent className="space-y-4">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">
              Quantity
            </label>
            <Input
              type="number"
              min={1}
              max={item.maxQuantity}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="text-xs text-muted-foreground">
              Drop Location
            </label>
            <Select
              value={dropLocationId}
              onValueChange={setDropLocationId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>
                    {loc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleOrder}>
            Request Delivery
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
