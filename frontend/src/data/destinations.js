export const destinations = [
  ['Bali, Indonesia', 'Asia', 'Island', 'Lush landscapes and spiritual retreats.', '1537996194471-e657df975ab4', 'Give yourself separate days for inland temples and coastal stops.'],
  ['Switzerland', 'Europe', 'Mountains', 'Snow-capped peaks and pristine lakes.', '1530122037265-a5f1f91d3b99', 'Choose a lakeside base or a mountain base according to how you want to spend most of the trip.'],
  ['Kyoto, Japan', 'Asia', 'Culture', 'Historic temples and modern culture.', '1493976040374-85c8e12f0c0e', 'Group temple visits by neighborhood and leave time to explore on foot.'],
  ['Maldives', 'Asia', 'Island', 'Overwater bungalows and clear waters.', '1514282401047-d79a71a590e8', 'Decide which island to stay on before comparing transfers and water activities.'],
  ['Amalfi Coast, Italy', 'Europe', 'Coast', 'Dramatic cliffs and coastal towns.', '1533669955142-6a73332af4db', 'Pick one coastal town as a base and plan day trips to nearby towns.'],
  ['Santorini, Greece', 'Europe', 'Island', 'Sunsets and whitewashed houses.', '1613395877344-13d4a8e0d49e', 'Leave an evening for a village walk and a sunset viewpoint.'],
].map(([title, region, landscape, description, photo, idea]) => ({
  slug: title.split(",")[0].toLowerCase().replaceAll(" ", "-"), title, region, landscape, description, idea,
  image: `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&q=80&w=800`,
}));

