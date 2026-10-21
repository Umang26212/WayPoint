const sampleListings = [

// =========================
// TRENDING
// =========================

{
title: "The Cedar Nest",
description:
"A warm wooden cabin tucked among cedar trees with wide mountain views. The quiet setting makes it ideal for slow mornings, evening chai, and exploring Old Manali.",
image: {
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "cedar-nest-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "cedar-nest-exterior",
},
{
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "cedar-nest-interior",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "cedar-nest-mountains",
},
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "cedar-nest-view",
},
],
price: 7500,
location: "Manali",
country: "India",
propertyType: "Cabin",
rating: 4.8,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Heating",
"Kitchen",
"Parking",
"Mountain view",
],
geometry: {
type: "Point",
coordinates: [77.1892, 32.2396],
},
category: "trending",
},

{
title: "Casa Palmora",
description:
"A relaxed Goan villa with bright interiors, a private pool, and outdoor space made for long lunches. Beaches, cafés, and North Goa's lively neighbourhoods are within easy reach.",
image: {
url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
filename: "casa-palmora-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
filename: "casa-palmora-villa",
},
{
url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
filename: "casa-palmora-pool",
},
{
url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
filename: "casa-palmora-living",
},
{
url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
filename: "casa-palmora-bedroom",
},
],
price: 6200,
location: "North Goa",
country: "India",
propertyType: "Villa",
rating: 4.8,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Pool",
"Kitchen",
"Parking",
"Air conditioning",
],
geometry: {
type: "Point",
coordinates: [73.7535, 15.5937],
},
category: "trending",
},

{
title: "Lakeview Aravali Retreat",
description:
"A peaceful retreat overlooking the Aravalli landscape, designed around open spaces, a garden, and a small pool. A comfortable base for discovering Udaipur's lakes and old city.",
image: {
url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80",
filename: "aravali-retreat-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80",
filename: "aravali-retreat-exterior",
},
{
url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
filename: "aravali-retreat-room",
},
{
url: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=80",
filename: "aravali-retreat-pool",
},
{
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "aravali-retreat-view",
},
],
price: 5800,
location: "Udaipur",
country: "India",
propertyType: "Villa",
rating: 4.7,
guests: 5,
bedrooms: 2,
beds: 3,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Pool",
"Breakfast",
"Parking",
"Garden",
],
geometry: {
type: "Point",
coordinates: [73.7125, 24.5854],
},
category: "trending",
},

// =========================
// ROOMS
// =========================

{
title: "Old Delhi Courtyard Room",
description:
"A compact private stay arranged around a traditional Delhi courtyard. It combines an old-city atmosphere with practical comforts for travellers who want to explore Chandni Chowk and nearby landmarks.",
image: {
url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
filename: "old-delhi-room-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
filename: "old-delhi-room",
},
{
url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80",
filename: "old-delhi-bedroom",
},
{
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
filename: "old-delhi-living",
},
],
price: 2800,
location: "New Delhi",
country: "India",
propertyType: "Apartment",
rating: 4.6,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Air conditioning",
"Workspace",
"TV",
],
geometry: {
type: "Point",
coordinates: [77.23, 28.6507],
},
category: "rooms",
},

{
title: "Pink City Studio",
description:
"A bright studio with simple modern interiors in Jaipur. Its compact layout works well for couples or solo travellers spending most of the day discovering the Pink City's markets, cafés, and forts.",
image: {
url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
filename: "pink-city-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
filename: "pink-city-studio",
},
{
url: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=80",
filename: "pink-city-kitchen",
},
{
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "pink-city-interior",
},
],
price: 3200,
location: "Jaipur",
country: "India",
propertyType: "Apartment",
rating: 4.7,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Air conditioning",
"Kitchen",
"Workspace",
],
geometry: {
type: "Point",
coordinates: [75.7873, 26.9124],
},
category: "rooms",
},

{
title: "Backwater View Room",
description:
"A calm Kerala stay overlooking the backwaters, with a private room, breakfast, and easy access to Alleppey's waterways. Best suited to travellers looking for a slower pace.",
image: {
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
filename: "backwater-room-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
filename: "backwater-room",
},
{
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "backwater-room-view",
},
{
url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
filename: "backwater-room-common",
},
],
price: 3900,
location: "Alleppey",
country: "India",
propertyType: "Entire home",
rating: 4.8,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Breakfast",
"Air conditioning",
"Water view",
],
geometry: {
type: "Point",
coordinates: [76.3388, 9.4981],
},
category: "rooms",
},

// =========================
// ICONIC CITIES
// =========================

{
title: "Marine Drive City Apartment",
description:
"A contemporary apartment for travellers who want Mumbai outside their window. Comfortable interiors, a dedicated workspace, and quick access to the city's coastal and cultural landmarks.",
image: {
url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
filename: "marine-drive-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
filename: "marine-drive-living",
},
{
url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
filename: "marine-drive-bedroom",
},
{
url: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=80",
filename: "marine-drive-kitchen",
},
],
price: 5200,
location: "Mumbai",
country: "India",
propertyType: "Apartment",
rating: 4.7,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Air conditioning",
"Kitchen",
"Workspace",
],
geometry: {
type: "Point",
coordinates: [72.8238, 18.9432],
},
category: "iconic-cities",
},

{
title: "Bangalore Garden Loft",
description:
"A comfortable city loft with a small garden setting, designed for travellers who want a peaceful base between Bengaluru's cafés, technology districts, and neighbourhoods.",
image: {
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "bangalore-loft-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "bangalore-loft",
},
{
url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
filename: "bangalore-loft-exterior",
},
{
url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80",
filename: "bangalore-loft-garden",
},
],
price: 3600,
location: "Bengaluru",
country: "India",
propertyType: "Apartment",
rating: 4.6,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Kitchen",
"Workspace",
"Parking",
],
geometry: {
type: "Point",
coordinates: [77.5946, 12.9716],
},
category: "iconic-cities",
},

{
title: "Kolkata Heritage Residence",
description:
"A spacious residence inspired by Kolkata's old-world architecture, with high-ceilinged rooms and a relaxed home-like atmosphere. A good base for exploring the city's food and cultural districts.",
image: {
url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80",
filename: "kolkata-heritage-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80",
filename: "kolkata-heritage-room",
},
{
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "kolkata-heritage-interior",
},
{
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "kolkata-heritage-living",
},
],
price: 3400,
location: "Kolkata",
country: "India",
propertyType: "Entire home",
rating: 4.5,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Kitchen",
"Air conditioning",
"TV",
],
geometry: {
type: "Point",
coordinates: [88.3639, 22.5726],
},
category: "iconic-cities",
},

// =========================
// MOUNTAINS
// =========================

{
title: "Pinewood Valley Cabin",
description:
"A cosy timber cabin surrounded by pine-covered slopes. Large windows bring the landscape indoors, while the fireplace and kitchen make it comfortable for a few quiet days in the mountains.",
image: {
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "pinewood-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "pinewood-exterior",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "pinewood-cabin",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "pinewood-valley",
},
],
price: 6800,
location: "Manali",
country: "India",
propertyType: "Cabin",
rating: 4.9,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Heating",
"Kitchen",
"Mountain view",
"Parking",
],
geometry: {
type: "Point",
coordinates: [77.1734, 32.2432],
},
category: "mountains",
},

{
title: "Kasol Riverside Hideaway",
description:
"A small riverside cabin with a laid-back atmosphere and the sound of the Parvati Valley nearby. Ideal for travellers who want cafés, walks, and mountain scenery without a packed schedule.",
image: {
url: "https://images.unsplash.com/photo-1478827387698-1527781a4887?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-riverside-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1478827387698-1527781a4887?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-riverside-cabin",
},
{
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-riverside-view",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-mountains",
},
],
price: 4200,
location: "Kasol",
country: "India",
propertyType: "Cabin",
rating: 4.8,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Wi-Fi",
"Heating",
"River view",
"Breakfast",
],
geometry: {
type: "Point",
coordinates: [77.3152, 32.0096],
},
category: "mountains",
},

{
title: "Snowline Retreat",
description:
"A warm cottage on the quieter side of Shimla, offering valley views and a comfortable base for slow walks, café hopping, and exploring the surrounding hills.",
image: {
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "snowline-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "snowline-view",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "snowline-cottage",
},
{
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "snowline-interior",
},
],
price: 5600,
location: "Shimla",
country: "India",
propertyType: "Cottage",
rating: 4.7,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Heating",
"Kitchen",
"Valley view",
],
geometry: {
type: "Point",
coordinates: [77.1734, 31.1048],
},
category: "mountains",
},

{
title: "Valley Edge Cottage",
description:
"A comfortable hill cottage overlooking the Mussoorie landscape. The interiors are simple and cosy, making it a practical choice for families or friends looking for a relaxed mountain stay.",
image: {
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "valley-edge-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "valley-edge-cottage",
},
{
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
filename: "valley-edge-bedroom",
},
{
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "valley-edge-lounge",
},
],
price: 4500,
location: "Mussoorie",
country: "India",
propertyType: "Cottage",
rating: 4.6,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Heating",
"Parking",
"Mountain view",
],
geometry: {
type: "Point",
coordinates: [78.0747, 30.4598],
},
category: "mountains",
},

// =========================
// CASTLES / HERITAGE
// =========================

{
title: "Aravalli Heritage Haveli",
description:
"A heritage-style residence inspired by Rajasthan's historic architecture, with courtyards, traditional details, and modern comforts. A memorable choice for travellers who want atmosphere as much as accommodation.",
image: {
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "aravalli-haveli-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "aravalli-haveli-exterior",
},
{
url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80",
filename: "aravalli-haveli-courtyard",
},
{
url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
filename: "aravalli-haveli-room",
},
{
url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
filename: "aravalli-haveli-pool",
},
],
price: 7200,
location: "Udaipur",
country: "India",
propertyType: "Villa",
rating: 4.9,
guests: 6,
bedrooms: 3,
beds: 3,
bathrooms: 3,
amenities: [
"Wi-Fi",
"Pool",
"Breakfast",
"Garden",
"Parking",
],
geometry: {
type: "Point",
coordinates: [73.6826, 24.5713],
},
category: "castles",
},

{
title: "Royal Courtyard Stay",
description:
"A character-filled Jaipur stay built around a quiet courtyard, with traditional textures and comfortable modern rooms. Convenient for guests exploring forts, bazaars, and the old city.",
image: {
url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
filename: "royal-courtyard-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
filename: "royal-courtyard-exterior",
},
{
url: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=80",
filename: "royal-courtyard-room",
},
{
url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80",
filename: "royal-courtyard-interior",
},
],
price: 6400,
location: "Jaipur",
country: "India",
propertyType: "Villa",
rating: 4.7,
guests: 5,
bedrooms: 2,
beds: 3,
bathrooms: 2,
amenities: [
"Wi-Fi",
"Breakfast",
"Garden",
"Air conditioning",
],
geometry: {
type: "Point",
coordinates: [75.8248, 26.9258],
},
category: "castles",
},

// =========================
// AMAZING POOLS
// =========================

{
title: "Palm Grove Pool Villa",
description:
"A spacious tropical villa centred around a private pool and garden. It is designed for relaxed group stays, with an outdoor area for evenings and a kitchen for longer visits.",
image: {
url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
filename: "palm-grove-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
filename: "palm-grove-pool",
},
{
url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
filename: "palm-grove-villa",
},
{
url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
filename: "palm-grove-interior",
},
],
price: 8500,
location: "Goa",
country: "India",
propertyType: "Villa",
rating: 4.9,
guests: 6,
bedrooms: 3,
beds: 3,
bathrooms: 3,
amenities: [
"Private pool",
"Wi-Fi",
"Kitchen",
"Parking",
"Garden",
],
geometry: {
type: "Point",
coordinates: [73.8278, 15.4909],
},
category: "amazing-pools",
},

{
title: "Kerala Infinity Retreat",
description:
"A hillside retreat where the infinity pool opens towards the green landscape of Munnar. Quiet mornings, cool evenings, and a slower rhythm make this a natural escape from city life.",
image: {
url: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=80",
filename: "kerala-infinity-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=80",
filename: "kerala-infinity-pool",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "kerala-infinity-view",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "kerala-infinity-room",
},
],
price: 7800,
location: "Munnar",
country: "India",
propertyType: "Villa",
rating: 4.8,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Infinity pool",
"Wi-Fi",
"Breakfast",
"Mountain view",
],
geometry: {
type: "Point",
coordinates: [77.0595, 10.0889],
},
category: "amazing-pools",
},

{
title: "Desert Pool House",
description:
"A modern desert hideaway combining warm interiors with a private pool. The property offers a comfortable contrast to the surrounding golden landscape and works especially well for relaxed evenings.",
image: {
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "desert-pool-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "desert-pool-house",
},
{
url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
filename: "desert-pool",
},
{
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
filename: "desert-pool-bedroom",
},
],
price: 6900,
location: "Jaisalmer",
country: "India",
propertyType: "Villa",
rating: 4.7,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Private pool",
"Wi-Fi",
"Air conditioning",
"Parking",
],
geometry: {
type: "Point",
coordinates: [70.9167, 26.9157],
},
category: "amazing-pools",
},

// =========================
// CAMPING
// =========================

{
title: "Riverside Camp Kasol",
description:
"A simple riverside camping experience surrounded by mountain scenery. Days are best spent walking through the valley, while evenings revolve around the campfire and clear mountain air.",
image: {
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-camp-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-camp-tent",
},
{
url: "https://images.unsplash.com/photo-1478827387698-1527781a4887?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-camp-mountains",
},
{
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "kasol-camp-evening",
},
],
price: 2200,
location: "Kasol",
country: "India",
propertyType: "Tent",
rating: 4.7,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Campfire",
"Breakfast",
"River view",
"Parking",
],
geometry: {
type: "Point",
coordinates: [77.3152, 32.0096],
},
category: "camping",
},

{
title: "Desert Stargazing Camp",
description:
"Spend the evening beneath the open desert sky in a comfortable tented camp near Jaisalmer. Dinner, a campfire, and wide views of the dunes create a distinctly desert experience.",
image: {
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "desert-camp-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "desert-camp-tent",
},
{
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "desert-camp-night",
},
{
url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
filename: "desert-camp-dining",
},
],
price: 2800,
location: "Jaisalmer",
country: "India",
propertyType: "Tent",
rating: 4.8,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Campfire",
"Breakfast",
"Dinner",
"Parking",
],
geometry: {
type: "Point",
coordinates: [70.9167, 26.9157],
},
category: "camping",
},

{
title: "Forest Edge Camp",
description:
"A simple nature camp near the forest edge, offering an easy base for short hikes and outdoor activities. Evenings are intentionally quiet, with shared campfire space and open surroundings.",
image: {
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "forest-camp-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80",
filename: "forest-camp-tent",
},
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "forest-camp-surroundings",
},
{
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "forest-camp-fire",
},
],
price: 2500,
location: "Rishikesh",
country: "India",
propertyType: "Tent",
rating: 4.6,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Campfire",
"Breakfast",
"Parking",
"Nature trails",
],
geometry: {
type: "Point",
coordinates: [78.2676, 30.0869],
},
category: "camping",
},

// =========================
// FARMS
// =========================

{
title: "Apple Orchard Farmstay",
description:
"A quiet farmstay surrounded by apple trees and Himalayan scenery. Guests can spend their mornings outdoors and return to a simple, comfortable room after exploring Shimla's surrounding villages.",
image: {
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "apple-orchard-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "apple-orchard-farm",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "apple-orchard-mountains",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "apple-orchard-room",
},
],
price: 3800,
location: "Shimla",
country: "India",
propertyType: "Farm stay",
rating: 4.8,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Breakfast",
"Garden",
"Mountain view",
"Parking",
],
geometry: {
type: "Point",
coordinates: [77.1734, 31.1048],
},
category: "farms",
},

{
title: "Kerala Spice Garden Stay",
description:
"A green farmstay surrounded by spice plantations, with shaded outdoor areas and easy access to nature trails. A good choice for travellers interested in Kerala's landscapes and local produce.",
image: {
url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
filename: "spice-garden-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
filename: "spice-garden-stay",
},
{
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "spice-garden-view",
},
{
url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
filename: "spice-garden-room",
},
],
price: 4100,
location: "Thekkady",
country: "India",
propertyType: "Farm stay",
rating: 4.7,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Breakfast",
"Garden",
"Wi-Fi",
"Nature trails",
],
geometry: {
type: "Point",
coordinates: [77.16, 9.605],
},
category: "farms",
},

// =========================
// ARCTIC / SNOW
// =========================

{
title: "Gulmarg Snow Cabin",
description:
"A warm mountain cabin designed for cold-weather stays, with heating, views of the surrounding slopes, and easy access to Gulmarg's winter landscape.",
image: {
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "gulmarg-snow-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "gulmarg-snow-cabin",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "gulmarg-snow-view",
},
{
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "gulmarg-snow-interior",
},
],
price: 7200,
location: "Gulmarg",
country: "India",
propertyType: "Cabin",
rating: 4.9,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Heating",
"Wi-Fi",
"Mountain view",
"Parking",
],
geometry: {
type: "Point",
coordinates: [74.38, 34.0484],
},
category: "arctic",
},

{
title: "Ski Valley Lodge",
description:
"A cosy lodge for a winter escape in Pahalgam, with warm interiors and views towards the surrounding mountains. Breakfast and heating make it suited to longer cold-weather stays.",
image: {
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "ski-valley-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "ski-valley-lodge",
},
{
url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=80",
filename: "ski-valley-landscape",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "ski-valley-room",
},
],
price: 6500,
location: "Pahalgam",
country: "India",
propertyType: "Cottage",
rating: 4.8,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Heating",
"Wi-Fi",
"Breakfast",
"Mountain view",
],
geometry: {
type: "Point",
coordinates: [75.315, 34.0161],
},
category: "arctic",
},

// =========================
// DOMES
// =========================

{
title: "Starlight Desert Dome",
description:
"A private dome designed around the desert night sky, with a comfortable interior, private deck, and open views. The experience is especially suited to couples looking for something different.",
image: {
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "starlight-dome-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1600&q=80",
filename: "starlight-dome-exterior",
},
{
url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
filename: "starlight-dome-interior",
},
{
url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
filename: "starlight-dome-deck",
},
],
price: 5200,
location: "Jaisalmer",
country: "India",
propertyType: "Dome",
rating: 4.9,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Air conditioning",
"Breakfast",
"Private deck",
"Stargazing",
],
geometry: {
type: "Point",
coordinates: [70.9167, 26.9157],
},
category: "domes",
},

{
title: "Himalayan Glass Dome",
description:
"A compact glass dome surrounded by mountain scenery, created for guests who want to wake up with the landscape around them. Heating and breakfast keep the experience comfortable in cooler weather.",
image: {
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "himalayan-dome-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80",
filename: "himalayan-dome",
},
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80",
filename: "himalayan-dome-interior",
},
{
url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
filename: "himalayan-dome-view",
},
],
price: 5900,
location: "Manali",
country: "India",
propertyType: "Dome",
rating: 4.8,
guests: 2,
bedrooms: 1,
beds: 1,
bathrooms: 1,
amenities: [
"Heating",
"Wi-Fi",
"Mountain view",
"Breakfast",
],
geometry: {
type: "Point",
coordinates: [77.1892, 32.2396],
},
category: "domes",
},

// =========================
// BOATS
// =========================

{
title: "Alleppey Houseboat Escape",
description:
"A private houseboat experience through Kerala's backwaters, with a deck for watching village life drift past and meals served onboard. Best experienced at an unhurried pace.",
image: {
url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
filename: "alleppey-houseboat-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
filename: "alleppey-houseboat-exterior",
},
{
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "alleppey-houseboat-water",
},
{
url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
filename: "alleppey-houseboat-room",
},
{
url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
filename: "alleppey-houseboat-deck",
},
],
price: 8500,
location: "Alleppey",
country: "India",
propertyType: "Houseboat",
rating: 4.9,
guests: 4,
bedrooms: 2,
beds: 2,
bathrooms: 2,
amenities: [
"Meals included",
"Water view",
"Air conditioning",
"Private deck",
],
geometry: {
type: "Point",
coordinates: [76.3388, 9.4981],
},
category: "boats",
},

{
title: "Backwater Sunset Cruiser",
description:
"A smaller private houseboat designed around the simple pleasure of watching the Kerala backwaters at sunset. The stay includes onboard meals and a private deck for taking in the scenery.",
image: {
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "sunset-cruiser-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "sunset-cruiser-water",
},
{
url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
filename: "sunset-cruiser-boat",
},
{
url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
filename: "sunset-cruiser-room",
},
],
price: 7200,
location: "Kumarakom",
country: "India",
propertyType: "Houseboat",
rating: 4.8,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Meals included",
"Water view",
"Air conditioning",
"Private deck",
],
geometry: {
type: "Point",
coordinates: [76.43, 9.617],
},
category: "boats",
},

{
title: "Lake Cruise Retreat",
description:
"A comfortable houseboat stay for travellers who want to experience Kerala's waterways without rushing from one attraction to another. The deck provides a front-row seat to the changing lakeside scenery.",
image: {
url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
filename: "lake-cruise-main",
},
images: [
{
url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
filename: "lake-cruise-room",
},
{
url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
filename: "lake-cruise-exterior",
},
{
url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
filename: "lake-cruise-view",
},
],
price: 6800,
location: "Kollam",
country: "India",
propertyType: "Houseboat",
rating: 4.6,
guests: 3,
bedrooms: 1,
beds: 2,
bathrooms: 1,
amenities: [
"Meals included",
"Water view",
"Air conditioning",
],
geometry: {
type: "Point",
coordinates: [76.595, 8.8932],
},
category: "boats",
},
];

module.exports = {
data: sampleListings,
};
