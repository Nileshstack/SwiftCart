
export type Item = {
  id: string;
  name: string;
  category: string;
  pickupLocationId: string;
  weightKg: number;
  fragile: boolean;
  maxQuantity: number;
  available: number;
};

export type Partner = {
  id: string;
  name: string;
  currentLocationId: string;
  maxCarryWeightKg: number;
  canHandleFragile: boolean;
  available: boolean;
};

export type AssignResult = {
  assignedPartnerId?: string;
  updatedPartners: Partner[]; 
  error?: string;
};

export function assignDeliveryPartner(params: {
  partners: Partner[];
  item: Item;
  quantity: number;
}): AssignResult {
  const { partners, item, quantity } = params;

  if (quantity <= 0) {
    return { updatedPartners: partners.map((p) => ({ ...p })), error: 'Quantity must be at least 1' };
  }

  if (quantity > item.maxQuantity) {
    return { updatedPartners: partners.map((p) => ({ ...p })), error: 'Requested quantity exceeds item maxQuantity' };
  }

  const requiredWeight = item.weightKg * quantity;

  const index = partners.findIndex((p) => {
    if (!p.available) return false;
    if (p.maxCarryWeightKg < requiredWeight) return false;
    if (item.fragile && !p.canHandleFragile) return false;
    return true;
  });

  if (index === -1) {
    return { updatedPartners: partners.map((p) => ({ ...p })), error: 'No delivery partner available' };
  }

  const assignedPartnerId = partners[index].id;
  const updatedPartners = partners.map((p, i) => (i === index ? { ...p, available: false } : { ...p }));

  return { assignedPartnerId, updatedPartners };
}

export default assignDeliveryPartner;
