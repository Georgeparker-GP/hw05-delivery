// delivery.js - calculates the delivery fee for an order
// Rules: delivery is free for members or for orders of 50 GEL or more,
// otherwise it costs 3 GEL + 0.5 GEL for every kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const pricePerKm = 0.5;
const normalFee = baseFee + distanceKm * pricePerKm;

// decision
let deliveryFee;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = normalFee;
}
const totalToPay = orderTotal + deliveryFee;

// result
console.log(`Order ${orderTotal} GEL, ${distanceKm} km, member: ${isMember} -> delivery ${deliveryFee} GEL, total ${totalToPay} GEL.`);