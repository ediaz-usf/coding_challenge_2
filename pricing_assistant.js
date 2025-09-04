// Coding Challenge 02

// va
const productName = 'donuts';
let costPerUnit = 1.50;
let basePrice = 5.00;
let discountRate = 0.1; // 10%
let salesTaxRate = 0.07; // 7%
let fixedMonthlyCosts = 5000.00;

const discountedPrice = basePrice * (1 - discountRate);
const finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
const profitPerUnit = finalPriceWithTax - costPerUnit;
const breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
const isProfitablePerUnit = profitPerUnit > 0;

console.log('Product Name:', productName);
console.log('Discounted price: $', discountedPrice.toFixed(2));
console.log('Final price with tax: $', finalPriceWithTax.toFixed(2));
console.log('Profit per unit: $', profitPerUnit.toFixed(2));
console.log('Break-even units:', breakEvenUnits);
console.log('Per-unit profitability?', isProfitablePerUnit);