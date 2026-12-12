// Tyre categories shown in "Featured tyre deals" (ShopSections.jsx) and the
// content of the pop-up that opens from each card's Explore button.
// `guide` links to a related article in blogPosts.js (optional).
export const tyreCategories = [
{
  title: 'Budget tyres',
  image: '/Budgettyres.png',
  badge: 'Great value',
  tagline: 'Safe, road-legal tyres at a lower price.',
  intro:
  'Budget tyres are a sensible choice when you want a safe, road-legal tyre without paying for premium-brand technology. Every tyre we sell meets UK legal standards and carries a tyre label, so you can compare grip and efficiency at a glance.',
  bestFor: ['Town and city driving', 'Lower annual mileage', 'Second cars and older vehicles'],
  highlights: [
  { title: 'Lower upfront cost', text: 'Get back on the road for less when the budget is tight.' },
  { title: 'Road-legal and tested', text: 'Built to the same legal standards as any tyre sold in the UK.' },
  { title: 'Easy to compare', text: 'The tyre label shows wet grip, fuel efficiency and noise ratings.' }],

  tip: 'Aim for a wet grip rating of B or better on the tyre label. It makes the biggest difference to braking on wet UK roads.',
  guide: { slug: 'budget-vs-premium-tyres', title: 'Budget vs Premium Tyres: What Is the Real Difference?' }
},
{
  title: 'Premium tyres',
  image: '/Premiumtyres.png',
  badge: 'Top performance',
  tagline: 'Leading brands, engineered for grip and long life.',
  intro:
  'Premium tyres from brands like Michelin, Continental, Pirelli and Bridgestone use the latest compounds and tread designs. You pay more up front, but you typically get shorter braking distances, a quieter ride and more miles from every tyre.',
  bestFor: ['High-mileage and motorway drivers', 'Performance and executive cars', 'Drivers who want maximum wet grip'],
  highlights: [
  { title: 'Shorter braking distances', text: 'Advanced compounds grip harder, especially in the wet.' },
  { title: 'Longer tread life', text: 'Slower wear often means a lower cost per mile over the life of the tyre.' },
  { title: 'Quieter and more efficient', text: 'Refined tread patterns reduce road noise and rolling resistance.' }],

  tip: "If you cover a lot of miles, a premium tyre's longer life can make it the cheaper option overall.",
  guide: { slug: 'budget-vs-premium-tyres', title: 'Budget vs Premium Tyres: What Is the Real Difference?' }
},
{
  title: 'EV tyres',
  image: '/EVtyres.png',
  badge: 'Electric & hybrid',
  tagline: 'Built for the weight, torque and range of electric cars.',
  intro:
  'Electric cars are heavier than their petrol equivalents and deliver instant torque, which wears standard tyres faster. EV tyres use reinforced construction and low rolling-resistance compounds to handle that load while helping you get more range from every charge.',
  bestFor: ['Fully electric cars', 'Plug-in and self-charging hybrids', 'Drivers who want to maximise range'],
  highlights: [
  { title: 'More range', text: 'Low rolling resistance means less energy used per mile.' },
  { title: 'Handles the extra weight', text: 'Stronger construction copes with heavy battery packs.' },
  { title: 'Quieter cabin', text: 'With no engine noise, tyre noise stands out. Many EV tyres are designed to reduce it.' }],

  tip: 'Standard tyres will fit an EV, but they usually wear faster and can reduce your range. Check your handbook for the recommended fitment.',
  guide: { slug: 'why-evs-need-specialist-tyres', title: 'Why EVs Need Specialist Tyres' }
},
{
  title: 'SUV tyres',
  image: '/SUVtyres.png',
  badge: 'SUV & 4x4',
  tagline: 'Strength and stability for larger vehicles.',
  intro:
  'SUVs and 4x4s are taller and heavier than most cars, so their tyres need stronger sidewalls and higher load ratings. Choose road-focused tyres for a quiet, efficient drive, or all-terrain tyres if you regularly leave the tarmac.',
  bestFor: ['Family SUVs and crossovers', 'Towing and heavy loads', 'Country lanes and light off-road'],
  highlights: [
  { title: 'Higher load capacity', text: 'Extra-load (XL) options are built to carry heavier vehicles and passengers.' },
  { title: 'Confident handling', text: 'Stiffer sidewalls reduce body roll in corners.' },
  { title: 'Road or all-terrain', text: 'Pick the tread pattern that matches where you really drive.' }],

  tip: 'Always match the load index and speed rating shown in your vehicle handbook. It matters even more on heavier SUVs.'
},
{
  title: 'Run flat tyres',
  image: '/runflat.png',
  badge: 'Puncture ready',
  tagline: 'Keep driving after a puncture.',
  intro:
  "Run flat tyres have reinforced sidewalls that support the car even when the tyre loses pressure. Instead of stopping at the roadside, you can usually carry on for around 50 miles at up to 50 mph to reach a safe place or a fitter. Check your handbook for your car's limits.",
  bestFor: ['Cars fitted with run flats from the factory', 'Vehicles without a spare wheel', 'Peace of mind on motorways'],
  highlights: [
  { title: 'Drive on after a puncture', text: 'No need to change a wheel at the side of a busy road.' },
  { title: 'No spare wheel needed', text: 'Frees up boot space and saves weight.' },
  { title: 'Easy to spot', text: 'Look for markings such as RFT, ROF, SSR or ZP on the sidewall.' }],

  tip: "Run flats need a tyre pressure monitoring system (TPMS) and should only be fitted to cars designed for them. Don't mix run flat and standard tyres on the same car.",
  guide: { slug: 'what-are-run-flat-tyres', title: 'What Are Run Flat Tyres and How Do They Work?' }
}];
