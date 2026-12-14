// Factual catalogue details only: no prices or promotional claims.
// To add a photo later, put it in /public/products and set image: '/products/file.jpg'
export const products = [
  { slug: 'cpar-sp-tablet', name: 'Cpar-SP', form: 'Tablet', composition: ['Aceclofenac 100 mg', 'Paracetamol 325 mg', 'Serratiopeptidase 15 mg'], pack: 'Strip of 10 tablets', category: 'Pain management', storage: 'Store below 30°C', prescription: true },
  { slug: 'anipar-tablet', name: 'Anipar', form: 'Tablet', composition: ['Nimesulide 100 mg', 'Paracetamol 325 mg'], pack: 'Strip of 10 tablets', category: 'Pain management', storage: 'Store below 30°C', prescription: true },
  { slug: 'a1mol-650-tablet', name: 'A1mol 650', form: 'Tablet', composition: ['Paracetamol 650 mg'], pack: 'Strip of 15 tablets', category: 'Pain management', storage: 'Store below 30°C', prescription: false },
  { slug: 'kt-gel', name: 'KT', form: 'Gel', composition: ['Diclofenac diethylamine 1.16% w/w', 'Linseed oil 3% w/w', 'Methyl salicylate 10% w/w', 'Menthol 5% w/w'], pack: 'Tube of 50 g', category: 'Pain management', storage: 'Store below 25°C', prescription: true },
  { slug: 'rgr-20-tablet', name: 'RGR 20', form: 'Tablet', composition: ['Rabeprazole 20 mg'], pack: 'Strip of 10 tablets', category: 'Gastrointestinal', storage: 'Store below 30°C', prescription: true },
  { slug: 'rgr-l-capsule-sr', name: 'RGR-L', form: 'Capsule SR', composition: ['Levosulpiride 75 mg', 'Rabeprazole 20 mg'], pack: '10 capsules SR', category: 'Gastrointestinal', storage: 'Store below 30°C', prescription: true },
];
export const categories = [...new Set(products.map((p) => p.category))];
export const fullName = (p) => `${p.name} ${p.form}`;
