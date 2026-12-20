// Factual catalogue details only: no prices or promotional claims.
// To add a photo later, put it in /public/products and set image: '/products/file.jpg'
export const products = [
  { slug: 'kt-gel', name: 'KT', form: 'Gel', composition: ['Diclofenac diethylamine 1.16% w/w', 'Linseed oil 3% w/w', 'Methyl salicylate 10% w/w', 'Menthol 5% w/w'], pack: 'Tube of 50 g', category: 'Pain management', storage: 'Store below 25°C', prescription: false },
  { slug: 'cpar-sp-tablet', name: 'Cpar-SP', form: 'Tablet', composition: ['Aceclofenac 100 mg', 'Paracetamol 325 mg', 'Serratiopeptidase 15 mg'], pack: 'Strip of 10 tablets', category: 'Pain management', storage: 'Store below 30°C', prescription: true },
  { slug: 'anipar-tablet', name: 'Anipar', form: 'Tablet', composition: ['Nimesulide 100 mg', 'Paracetamol 325 mg'], pack: 'Strip of 10 tablets', category: 'Pain management', storage: 'Store below 30°C', prescription: true },
  { slug: 'rgr-20-tablet', name: 'RGR 20', form: 'Tablet', composition: ['Rabeprazole 20 mg'], pack: 'Strip of 10 tablets', category: 'Gastrointestinal', storage: 'Store below 30°C', prescription: true },
  { slug: 'rgr-l-capsule-sr', name: 'RGR-L', form: 'Capsule SR', composition: ['Levosulpiride 75 mg', 'Rabeprazole 20 mg'], pack: '10 capsules SR', category: 'Gastrointestinal', storage: 'Store below 30°C', prescription: true },
  { slug: 'ktcoxib-capsule', name: 'Ktcoxib', form: 'Capsule', composition: ['Polmacoxib 2 mg'], category: 'Pain management', prescription: true },
  { slug: 'lubnee-tablet', name: 'Lubnee', form: 'Tablet', composition: ['Glucosamine', 'Methylsulfonylmethane', 'Diacerein'], category: 'Pain management', prescription: true },
  { slug: 'hazmazyme-syrup', name: 'Hazmazyme', form: 'Syrup', composition: ['Fungal Diastase', 'Pepsin'], category: 'Gastrointestinal', prescription: true },
  { slug: 'guncal-syrup', name: 'Guncal', form: 'Suspension Syrup', composition: ['Calcium Carbonate', 'Magnesium Hydroxide', 'Zinc Gluconate', 'Vitamin D3'], category: 'Nutrition and supplements', prescription: true },
  { slug: 'guncal-tablet', name: 'Guncal', form: 'Tablet', composition: ['Calcium Citrate Malate', 'Vitamin D-3', 'Magnesium Hydroxide', 'Zinc'], category: 'Nutrition and supplements', prescription: true },
  { slug: 'gunvit', name: 'Gunvit', form: '', composition: ['Multimineral', 'Multivitamin'], category: 'Nutrition and supplements', prescription: true },
  { slug: 'vd3-60k-granules', name: 'VD3 60K', form: 'Granules Sachet', composition: ['Cholecalciferol'], category: 'Nutrition and supplements', prescription: true },
  { slug: 'vivclox-lb-tablet', name: 'Vivclox-LB', form: 'Tablet', composition: ['Amoxycillin', 'Potassium Clavulanate', 'Lactic Acid Bacillus'], category: 'Anti-infectives', prescription: true },
];
export const categories = [...new Set(products.map((p) => p.category))];
export const fullName = (p) => [p.name, p.form].filter(Boolean).join(' ');
