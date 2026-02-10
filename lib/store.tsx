"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import assignDeliveryPartner, { Partner as PartnerType, Item as ItemType } from './assignPartner';
import rawData from '../data/mockData.json';

export type Location = {
  id: string;
  name: string;
  type: string;
};

export type OrderStatus = 'Requested' | 'Assigned' | 'Picked Up' | 'Delivered';

export type Order = {
  orderId: string;
  itemId: string;
  quantity: number;
  pickupLocationId: string;
  dropLocationId: string;
  assignedPartnerId?: string;
  status: OrderStatus;
  createdAt: string;
  assignmentError?: string;
};

type AppState = {
  items: ItemType[];
  locations: Location[];
  partners: PartnerType[];
  orders: Order[];
};

type StoreActions = {
  createOrder: (args: { itemId: string; quantity: number; dropLocationId: string }) => { success: boolean; order?: Order; error?: string };
  advanceOrderStatus: (orderId: string) => { success: boolean; error?: string };
  getItemName: (id: string) => string;
  getLocationName: (id: string) => string;
  getPartnerName: (id?: string) => string;
};

const initialState: AppState = {
  items: [],
  locations: [],
  partners: [],
  orders: []
};

const StoreContext = createContext<{ state: AppState; actions: StoreActions } | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  useEffect(() => {

    const items = (rawData as any).items.map((i: any) => ({ ...i }));
    const locations = (rawData as any).locations.map((l: any) => ({ ...l }));
    const partners = (rawData as any).deliveryPartners.map((p: any) => ({ ...p }));

    setState({ items, locations, partners, orders: [] });
  }, []);

  const getItemName = (id: string) => state.items.find((i) => i.id === id)?.name ?? 'Unknown item';
  const getLocationName = (id: string) => state.locations.find((l) => l.id === id)?.name ?? 'Unknown location';
  const getPartnerName = (id?: string) => (id ? state.partners.find((p) => p.id === id)?.name ?? 'Unknown partner' : '-');


  function createOrder({ itemId, quantity, dropLocationId }: { itemId: string; quantity: number; dropLocationId: string }) {
    const item = state.items.find((it) => it.id === itemId);
    if (!item) return { success: false, error: 'Item not found' };

    if (quantity <= 0) return { success: false, error: 'Quantity must be at least 1' };
    if (quantity > item.maxQuantity) return { success: false, error: 'Quantity exceeds maxQuantity' };
    if (quantity > item.available) return { success: false, error: 'Not enough item stock available' };

    const assignResult = assignDeliveryPartner({ partners: state.partners, item, quantity });

    const pickupLocationId = item.pickupLocationId;

    const updatedItems = state.items.map((it) => (it.id === item.id ? { ...it, available: it.available - quantity } : { ...it }));

    const updatedPartners = assignResult.updatedPartners;

    const newOrder: Order = {
      orderId: `order_${Date.now()}`,
      itemId: item.id,
      quantity,
      pickupLocationId,
      dropLocationId,
      assignedPartnerId: assignResult.assignedPartnerId,
      status: assignResult.assignedPartnerId ? 'Assigned' : 'Requested',
      createdAt: new Date().toISOString(),
      assignmentError: assignResult.error
    };

    setState((prev) => ({ ...prev, items: updatedItems, partners: updatedPartners, orders: [...prev.orders, newOrder] }));

    if (assignResult.assignedPartnerId) return { success: true, order: newOrder };
    return { success: false, error: assignResult.error, order: newOrder };
  }

 
  function advanceOrderStatus(orderId: string) {
    const order = state.orders.find((o) => o.orderId === orderId);
    if (!order) return { success: false, error: 'Order not found' };

    const statusSequence: OrderStatus[] = ['Requested', 'Assigned', 'Picked Up', 'Delivered'];
    const currentIndex = statusSequence.indexOf(order.status);
    if (currentIndex === -1 || currentIndex === statusSequence.length - 1) return { success: false, error: 'Cannot advance status' };

    const nextStatus = statusSequence[currentIndex + 1];

    let updatedPartners = state.partners.map((p) => ({ ...p }));
    if (nextStatus === 'Delivered' && order.assignedPartnerId) {
      updatedPartners = state.partners.map((p) => (p.id === order.assignedPartnerId ? { ...p, available: true } : { ...p }));
    }

    const updatedOrders = state.orders.map((o) => (o.orderId === orderId ? { ...o, status: nextStatus } : { ...o }));

    setState((prev) => ({ ...prev, partners: updatedPartners, orders: updatedOrders }));

    return { success: true };
  }

  const actions: StoreActions = {
    createOrder,
    advanceOrderStatus,
    getItemName,
    getLocationName,
    getPartnerName
  };

  return <StoreContext.Provider value={{ state, actions }}>{children}</StoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useAppStore must be used within AppProvider');
  return ctx;
}
