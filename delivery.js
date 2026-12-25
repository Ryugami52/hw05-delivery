// delivery.js - ითვლის მიტანის საფასურს და ბეჭდავს, უფასოა თუ არა მიტანა
// წესები: მიტანა უფასოა წევრებისთვის ან 50-იანი და მეტი შეკვეთისთვის,
// სხვა შემთხვევაში საფასური = 3 + 0.5 ყოველ კილომეტრზე

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const feePerKm = 0.5;
const freeDeliveryLimit = 50;
const standardFee = baseFee + feePerKm * distanceKm;

// decision
let deliveryFee;
let reason;
if (isMember) {
  deliveryFee = 0;
  reason = "you are a member";
} else if (orderTotal >= freeDeliveryLimit) {
  deliveryFee = 0;
  reason = `your order is ${freeDeliveryLimit} or more`;
} else {
  deliveryFee = standardFee;
  reason = `${distanceKm} km at ${feePerKm} per km plus ${baseFee} base fee`;
}

// result
if (deliveryFee === 0) {
  console.log(`Order ${orderTotal}, ${distanceKm} km: delivery is free because ${reason}.`);
} else {
  console.log(`Order ${orderTotal}, ${distanceKm} km: delivery costs ${deliveryFee.toFixed(2)} (${reason}). Total: ${(orderTotal + deliveryFee).toFixed(2)}.`);
}