const products = [
  {
    "product_id": 1,
    "product_name": "Wireless Bluetooth Earbuds",
    "product_price": 1499,
    "product_description": "Compact earbuds with deep bass, touch controls, and 24-hour battery backup.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Bluetooth+Earbuds",
    "stock_quantity": 45
  },
  {
    "product_id": 2,
    "product_name": "Cotton Crew Neck T-Shirt",
    "product_price": 499,
    "product_description": "Breathable 100% cotton regular-fit t-shirt suitable for everyday wear.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Cotton+T-Shirt",
    "stock_quantity": 120
  },
  {
    "product_id": 3,
    "product_name": "Stainless Steel Water Bottle",
    "product_price": 699,
    "product_description": "1-litre double-walled insulated bottle that keeps beverages cold for 24 hours.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Water+Bottle",
    "stock_quantity": 85
  },
  {
    "product_id": 4,
    "product_name": "Mechanical Gaming Keyboard",
    "product_price": 2899,
    "product_description": "RGB backlit keyboard with tactile blue switches and anti-ghosting keys.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Gaming+Keyboard",
    "stock_quantity": 30
  },
  {
    "product_id": 5,
    "product_name": "Yoga Mat with Carrying Strap",
    "product_price": 799,
    "product_description": "Non-slip 6mm thick eco-friendly mat ideal for yoga and floor workouts.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Yoga+Mat",
    "stock_quantity": 64
  },
  {
    "product_id": 6,
    "product_name": "Ceramic Coffee Mug Set",
    "product_price": 599,
    "product_description": "Set of 2 microwave-safe matte finish mugs with a 350ml capacity.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Coffee+Mug+Set",
    "stock_quantity": 92
  },
  {
    "product_id": 7,
    "product_name": "Vitamin C Face Serum",
    "product_price": 649,
    "product_description": "Brightening 30ml serum enriched with hyaluronic acid for daily skincare.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Vitamin+C+Serum",
    "stock_quantity": 110
  },
  {
    "product_id": 8,
    "product_name": "Running Shoes for Men",
    "product_price": 2499,
    "product_description": "Lightweight mesh running shoes with cushioned EVA sole for added comfort.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Running+Shoes",
    "stock_quantity": 38
  },
  {
    "product_id": 9,
    "product_name": "Hardcover Ruled Notebook",
    "product_price": 299,
    "product_description": "A5 size journal with 200 thick acid-free pages and a ribbon bookmark.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Ruled+Notebook",
    "stock_quantity": 150
  },
  {
    "product_id": 10,
    "product_name": "Organic Green Tea Bags",
    "product_price": 349,
    "product_description": "Pack of 50 antioxidant-rich whole leaf green tea bags.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Green+Tea+Bags",
    "stock_quantity": 76
  },
  {
    "product_id": 11,
    "product_name": "USB-C Fast Charging Cable",
    "product_price": 399,
    "product_description": "1.5-metre braided nylon cable supporting 65W fast charging and data sync.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=USB-C+Cable",
    "stock_quantity": 200
  },
  {
    "product_id": 12,
    "product_name": "Slim Fit Denim Jeans",
    "product_price": 1799,
    "product_description": "Stretchable dark-wash denim jeans designed for all-day comfort.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Denim+Jeans",
    "stock_quantity": 54
  },
  {
    "product_id": 13,
    "product_name": "Non-Stick Frying Pan",
    "product_price": 1199,
    "product_description": "24cm aluminium frying pan with induction base and cool-touch handle.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Frying+Pan",
    "stock_quantity": 41
  },
  {
    "product_id": 14,
    "product_name": "Adjustable Dumbbell Pair",
    "product_price": 3499,
    "product_description": "Set of two 5kg-to-15kg adjustable dumbbells with rubber grip handles.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Dumbbell+Pair",
    "stock_quantity": 18
  },
  {
    "product_id": 15,
    "product_name": "Atomic Habits Paperback",
    "product_price": 450,
    "product_description": "Bestselling self-improvement guide on building good habits and breaking bad ones.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Atomic+Habits",
    "stock_quantity": 135
  },
  {
    "product_id": 16,
    "product_name": "Smartwatch with Fitness Tracker",
    "product_price": 2999,
    "product_description": "1.8-inch HD display smartwatch with heart rate, SpO2, and sleep monitoring.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Smartwatch",
    "stock_quantity": 27
  },
  {
    "product_id": 17,
    "product_name": "Leather Bi-Fold Wallet",
    "product_price": 899,
    "product_description": "Genuine leather wallet with RFID protection and 6 card slots.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Leather+Wallet",
    "stock_quantity": 68
  },
  {
    "product_id": 18,
    "product_name": "Electric Kettle 1.5L",
    "product_price": 999,
    "product_description": "Fast-boiling stainless steel electric kettle with auto shut-off feature.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Electric+Kettle",
    "stock_quantity": 59
  },
  {
    "product_id": 19,
    "product_name": "Aloe Vera Hydrating Gel",
    "product_price": 249,
    "product_description": "Multi-purpose soothing gel for skin and hair free from parabens.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Aloe+Vera+Gel",
    "stock_quantity": 140
  },
  {
    "product_id": 20,
    "product_name": "Canvas Casual Sneakers",
    "product_price": 1299,
    "product_description": "Classic low-top canvas sneakers with vulcanized rubber outsole.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Canvas+Sneakers",
    "stock_quantity": 46
  },
  {
    "product_id": 21,
    "product_name": "Wireless Ergonomic Mouse",
    "product_price": 749,
    "product_description": "2.4GHz optical mouse with silent clicks and adjustable DPI settings.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Wireless+Mouse",
    "stock_quantity": 95
  },
  {
    "product_id": 22,
    "product_name": "Floral Print Summer Dress",
    "product_price": 1399,
    "product_description": "Lightweight rayon A-line dress with short sleeves and waist tie.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Summer+Dress",
    "stock_quantity": 33
  },
  {
    "product_id": 23,
    "product_name": "LED Desk Lamp",
    "product_price": 899,
    "product_description": "Rechargeable study lamp with 3 brightness levels and flexible gooseneck.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=LED+Desk+Lamp",
    "stock_quantity": 72
  },
  {
    "product_id": 24,
    "product_name": "Resistance Bands Set",
    "product_price": 549,
    "product_description": "Set of 5 color-coded latex loop bands for strength and mobility training.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Resistance+Bands",
    "stock_quantity": 105
  },
  {
    "product_id": 25,
    "product_name": "The Psychology of Money",
    "product_price": 320,
    "product_description": "Timeless lessons on wealth, greed, and personal finance behaviour.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Psychology+of+Money",
    "stock_quantity": 160
  },
  {
    "product_id": 26,
    "product_name": "Portable Bluetooth Speaker",
    "product_price": 1999,
    "product_description": "IPX7 waterproof speaker with 10W stereo output and 12-hour playtime.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Bluetooth+Speaker",
    "stock_quantity": 49
  },
  {
    "product_id": 27,
    "product_name": "UV Polarized Sunglasses",
    "product_price": 1099,
    "product_description": "Unisex aviator sunglasses with UV400 protection and metal frame.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Sunglasses",
    "stock_quantity": 61
  },
  {
    "product_id": 28,
    "product_name": "Microfibre Bath Towel",
    "product_price": 499,
    "product_description": "Quick-dry soft bath towel suitable for home, gym, and travel.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Bath+Towel",
    "stock_quantity": 88
  },
  {
    "product_id": 29,
    "product_name": "Sunscreen Gel SPF 50",
    "product_price": 449,
    "product_description": "Non-greasy broad-spectrum sunscreen with matte finish and PA++++ rating.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Sunscreen+SPF+50",
    "stock_quantity": 115
  },
  {
    "product_id": 30,
    "product_name": "Wooden Chess Board Set",
    "product_price": 1249,
    "product_description": "Foldable magnetic wooden chess board with hand-carved pieces.",
    "product_category": "Toys & Games",
    "product_image": "https://placehold.co/600x400?text=Chess+Board",
    "stock_quantity": 24
  },
  {
    "product_id": 31,
    "product_name": "10000mAh Power Bank",
    "product_price": 1199,
    "product_description": "Slim lithium-polymer power bank with dual USB output and 20W PD.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Power+Bank",
    "stock_quantity": 79
  },
  {
    "product_id": 32,
    "product_name": "Hooded Fleece Sweatshirt",
    "product_price": 1499,
    "product_description": "Warm pullover hoodie with kangaroo pocket and drawstring hood.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Fleece+Hoodie",
    "stock_quantity": 43
  },
  {
    "product_id": 33,
    "product_name": "Spice Organizer Rack",
    "product_price": 849,
    "product_description": "Rotating stainless steel rack with 12 airtight glass spice jars.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Spice+Rack",
    "stock_quantity": 35
  },
  {
    "product_id": 34,
    "product_name": "Speed Skipping Rope",
    "product_price": 299,
    "product_description": "Adjustable steel wire jump rope with smooth ball-bearing handles.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Skipping+Rope",
    "stock_quantity": 130
  },
  {
    "product_id": 35,
    "product_name": "Deep Work Paperback",
    "product_price": 380,
    "product_description": "Practical rules for focused success in a distracted digital world.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Deep+Work",
    "stock_quantity": 98
  },
  {
    "product_id": 36,
    "product_name": "Laptop Sleeve 15.6 Inch",
    "product_price": 699,
    "product_description": "Water-resistant padded sleeve with front pocket for charger and mouse.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Laptop+Sleeve",
    "stock_quantity": 66
  },
  {
    "product_id": 37,
    "product_name": "Gel Pen Pack of 10",
    "product_price": 149,
    "product_description": "Smooth-writing 0.5mm black ink gel pens with comfortable rubber grip.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Gel+Pen+Pack",
    "stock_quantity": 250
  },
  {
    "product_id": 38,
    "product_name": "Extra Virgin Olive Oil 500ml",
    "product_price": 749,
    "product_description": "Cold-pressed olive oil suitable for salads, dipping, and light cooking.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Olive+Oil",
    "stock_quantity": 52
  },
  {
    "product_id": 39,
    "product_name": "Beard Trimmer Cordless",
    "product_price": 1299,
    "product_description": "Rechargeable trimmer with 20 length settings and washable steel blades.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Beard+Trimmer",
    "stock_quantity": 40
  },
  {
    "product_id": 40,
    "product_name": "Formal Leather Loafers",
    "product_price": 2799,
    "product_description": "Slip-on black leather loafers with cushioned insole for office wear.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Leather+Loafers",
    "stock_quantity": 21
  },
  {
    "product_id": 41,
    "product_name": "Noise Cancelling Headphones",
    "product_price": 4999,
    "product_description": "Over-ear wireless headphones with active noise cancellation and 40h battery.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Headphones",
    "stock_quantity": 19
  },
  {
    "product_id": 42,
    "product_name": "Linen Button-Down Shirt",
    "product_price": 1599,
    "product_description": "Casual slim-fit linen blend shirt ideal for warm weather.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Linen+Shirt",
    "stock_quantity": 57
  },
  {
    "product_id": 43,
    "product_name": "French Press Coffee Maker",
    "product_price": 1099,
    "product_description": "600ml borosilicate glass carafe with stainless steel plunger filter.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=French+Press",
    "stock_quantity": 32
  },
  {
    "product_id": 44,
    "product_name": "Badminton Racquet Pair",
    "product_price": 999,
    "product_description": "Lightweight aluminium frame racquets with cover and 3 nylon shuttlecocks.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Badminton+Racquets",
    "stock_quantity": 44
  },
  {
    "product_id": 45,
    "product_name": "Sapiens: A Brief History",
    "product_price": 499,
    "product_description": "Acclaimed overview of human history from the Stone Age to modern times.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Sapiens+Book",
    "stock_quantity": 83
  },
  {
    "product_id": 46,
    "product_name": "Canvas Travel Backpack",
    "product_price": 1899,
    "product_description": "30-litre water-resistant backpack with dedicated laptop compartment.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Travel+Backpack",
    "stock_quantity": 37
  },
  {
    "product_id": 47,
    "product_name": "Sticky Notes Cube",
    "product_price": 199,
    "product_description": "400 neon-colored self-stick memo sheets for quick desk reminders.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Sticky+Notes",
    "stock_quantity": 180
  },
  {
    "product_id": 48,
    "product_name": "Raw Forest Honey 500g",
    "product_price": 425,
    "product_description": "Unprocessed multifloral honey sourced directly from forest apiaries.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Forest+Honey",
    "stock_quantity": 62
  },
  {
    "product_id": 49,
    "product_name": "Charcoal Face Wash",
    "product_price": 279,
    "product_description": "Deep-cleansing activated charcoal wash for oily and acne-prone skin.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Charcoal+Face+Wash",
    "stock_quantity": 125
  },
  {
    "product_id": 50,
    "product_name": "Cushioned Home Slippers",
    "product_price": 399,
    "product_description": "Soft EVA anti-skid sliders suitable for indoor and casual outdoor use.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Home+Slippers",
    "stock_quantity": 90
  },
  {
    "product_id": 51,
    "product_name": "External SSD 1TB",
    "product_price": 6999,
    "product_description": "Pocket-sized solid-state drive with USB 3.2 Gen 2 transfer speeds.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=External+SSD+1TB",
    "stock_quantity": 14
  },
  {
    "product_id": 52,
    "product_name": "Chino Casual Trousers",
    "product_price": 1399,
    "product_description": "Tailored cotton-stretch chinos with side slant pockets.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Chino+Trousers",
    "stock_quantity": 48
  },
  {
    "product_id": 53,
    "product_name": "Digital Kitchen Scale",
    "product_price": 449,
    "product_description": "Precision food scale measuring up to 10kg with tare function and LCD screen.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Kitchen+Scale",
    "stock_quantity": 73
  },
  {
    "product_id": 54,
    "product_name": "Foam Roller for Recovery",
    "product_price": 899,
    "product_description": "High-density textured roller designed to ease muscle tension post-workout.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Foam+Roller",
    "stock_quantity": 39
  },
  {
    "product_id": 55,
    "product_name": "The Alchemist Paperback",
    "product_price": 299,
    "product_description": "Inspiring novel about a young shepherd's journey to follow his dreams.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=The+Alchemist",
    "stock_quantity": 145
  },
  {
    "product_id": 56,
    "product_name": "Analog Quartz Wristwatch",
    "product_price": 2199,
    "product_description": "Minimalist round dial watch with brown leather strap and water resistance.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Quartz+Watch",
    "stock_quantity": 26
  },
  {
    "product_id": 57,
    "product_name": "Whiteboard Markers Set",
    "product_price": 179,
    "product_description": "Pack of 4 low-odor dry-erase markers in black, blue, red, and green.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Whiteboard+Markers",
    "stock_quantity": 170
  },
  {
    "product_id": 58,
    "product_name": "Roasted Almonds 250g",
    "product_price": 349,
    "product_description": "Lightly salted crunchy California almonds packed in a resealable pouch.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Roasted+Almonds",
    "stock_quantity": 94
  },
  {
    "product_id": 59,
    "product_name": "Argan Oil Hair Serum",
    "product_price": 499,
    "product_description": "Frizz-control 100ml serum providing heat protection and natural shine.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Hair+Serum",
    "stock_quantity": 81
  },
  {
    "product_id": 60,
    "product_name": "Rubik's Speed Cube 3x3",
    "product_price": 349,
    "product_description": "Stickerless smooth-turning puzzle cube for beginners and speedcubers.",
    "product_category": "Toys & Games",
    "product_image": "https://placehold.co/600x400?text=Speed+Cube",
    "stock_quantity": 112
  },
  {
    "product_id": 61,
    "product_name": "Full HD Webcam 1080p",
    "product_price": 1799,
    "product_description": "Plug-and-play webcam with built-in noise-reducing mic and privacy cover.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=HD+Webcam",
    "stock_quantity": 31
  },
  {
    "product_id": 62,
    "product_name": "Knitted Winter Beanie",
    "product_price": 349,
    "product_description": "Soft stretchable acrylic knit cap that keeps you warm in cold weather.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Winter+Beanie",
    "stock_quantity": 77
  },
  {
    "product_id": 63,
    "product_name": "Airtight Storage Containers",
    "product_price": 799,
    "product_description": "Set of 6 BPA-free plastic pantry jars for grains, pulses, and snacks.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Storage+Containers",
    "stock_quantity": 58
  },
  {
    "product_id": 64,
    "product_name": "Gym Duffel Bag",
    "product_price": 949,
    "product_description": "Compact sports bag featuring a separate ventilated shoe compartment.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Gym+Duffel+Bag",
    "stock_quantity": 42
  },
  {
    "product_id": 65,
    "product_name": "Ikigai Hardcover",
    "product_price": 399,
    "product_description": "Japanese secret to a long, balanced, and purposeful life.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Ikigai+Book",
    "stock_quantity": 108
  },
  {
    "product_id": 66,
    "product_name": "Reversible Leather Belt",
    "product_price": 799,
    "product_description": "Black-and-brown two-in-one formal belt with rotating metal buckle.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Leather+Belt",
    "stock_quantity": 63
  },
  {
    "product_id": 67,
    "product_name": "Desk Pen Organizer",
    "product_price": 399,
    "product_description": "Mesh metal desk caddy with 6 compartments and a slide-out drawer.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Pen+Organizer",
    "stock_quantity": 86
  },
  {
    "product_id": 68,
    "product_name": "Dark Chocolate Bar 70%",
    "product_price": 199,
    "product_description": "Rich single-origin 100g dark chocolate crafted with natural cocoa butter.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Dark+Chocolate",
    "stock_quantity": 195
  },
  {
    "product_id": 69,
    "product_name": "Electric Toothbrush",
    "product_price": 1499,
    "product_description": "Sonic toothbrush with 3 brushing modes, 2-minute timer, and spare head.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Electric+Toothbrush",
    "stock_quantity": 29
  },
  {
    "product_id": 70,
    "product_name": "Ankle Sports Socks Pack",
    "product_price": 399,
    "product_description": "Pack of 5 cushioned cotton ankle socks with breathable arch support.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Sports+Socks",
    "stock_quantity": 155
  },
  {
    "product_id": 71,
    "product_name": "Wi-Fi Dual-Band Router",
    "product_price": 2299,
    "product_description": "AC1200 wireless router with 4 external antennas for wider home coverage.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Wi-Fi+Router",
    "stock_quantity": 23
  },
  {
    "product_id": 72,
    "product_name": "Bamboo Chopping Board",
    "product_price": 499,
    "product_description": "Eco-friendly antibacterial cutting board with juice groove and handle.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Chopping+Board",
    "stock_quantity": 69
  },
  {
    "product_id": 73,
    "product_name": "Football Size 5",
    "product_price": 699,
    "product_description": "Machine-stitched synthetic PU football suitable for turf and grass.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Football+Size+5",
    "stock_quantity": 53
  },
  {
    "product_id": 74,
    "product_name": "Zero to One Paperback",
    "product_price": 420,
    "product_description": "Notes on startups, innovation, and building companies that create value.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Zero+to+One",
    "stock_quantity": 91
  },
  {
    "product_id": 75,
    "product_name": "Compact Folding Umbrella",
    "product_price": 549,
    "product_description": "Windproof 3-fold umbrella with automatic open/close button.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Folding+Umbrella",
    "stock_quantity": 74
  },
  {
    "product_id": 76,
    "product_name": "Watercolor Paint Set",
    "product_price": 349,
    "product_description": "24 vibrant watercolor cakes with mixing palette and round brush.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Watercolor+Set",
    "stock_quantity": 60
  },
  {
    "product_id": 77,
    "product_name": "Instant Filter Coffee 200g",
    "product_price": 299,
    "product_description": "Rich South Indian style roasted coffee and chicory blend.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Filter+Coffee",
    "stock_quantity": 118
  },
  {
    "product_id": 78,
    "product_name": "Lip Balm SPF 15",
    "product_price": 179,
    "product_description": "Moisturizing shea butter lip balm that prevents dryness and chapping.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Lip+Balm+SPF+15",
    "stock_quantity": 210
  },
  {
    "product_id": 79,
    "product_name": "Hiking Trekking Boots",
    "product_price": 3499,
    "product_description": "Water-resistant high-ankle boots with deep-lug grip for rough trails.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Trekking+Boots",
    "stock_quantity": 16
  },
  {
    "product_id": 80,
    "product_name": "UNO Card Game",
    "product_price": 199,
    "product_description": "Classic family color-and-number matching card game for 2 to 10 players.",
    "product_category": "Toys & Games",
    "product_image": "https://placehold.co/600x400?text=UNO+Card+Game",
    "stock_quantity": 142
  },
  {
    "product_id": 81,
    "product_name": "Smart LED Bulb 9W",
    "product_price": 599,
    "product_description": "Wi-Fi enabled RGBWW bulb compatible with voice assistants and mobile app.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Smart+LED+Bulb",
    "stock_quantity": 103
  },
  {
    "product_id": 82,
    "product_name": "Handloom Cotton Bedsheet",
    "product_price": 1499,
    "product_description": "King-size breathable cotton bedsheet set with 2 matching pillow covers.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Cotton+Bedsheet",
    "stock_quantity": 34
  },
  {
    "product_id": 83,
    "product_name": "Steel Protein Shaker 700ml",
    "product_price": 649,
    "product_description": "Leak-proof stainless steel shaker bottle with wire whisk ball.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Protein+Shaker",
    "stock_quantity": 87
  },
  {
    "product_id": 84,
    "product_name": "To Kill a Mockingbird",
    "product_price": 350,
    "product_description": "Classic Pulitzer Prize-winning novel exploring justice and empathy.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=Mockingbird+Book",
    "stock_quantity": 71
  },
  {
    "product_id": 85,
    "product_name": "Neck Pillow for Travel",
    "product_price": 599,
    "product_description": "Memory foam U-shaped travel pillow with washable velvet cover.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Neck+Pillow",
    "stock_quantity": 55
  },
  {
    "product_id": 86,
    "product_name": "Scientific Calculator",
    "product_price": 899,
    "product_description": "240-function dual-line display calculator ideal for students and engineers.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Calculator",
    "stock_quantity": 47
  },
  {
    "product_id": 87,
    "product_name": "Rolled Oats 1kg",
    "product_price": 249,
    "product_description": "Whole-grain gluten-free rolled oats for healthy breakfast bowls.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Rolled+Oats",
    "stock_quantity": 128
  },
  {
    "product_id": 88,
    "product_name": "Sheet Mask Combo Pack",
    "product_price": 399,
    "product_description": "Pack of 5 hydrating facial sheet masks with aloe, rose, and green tea.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Sheet+Mask+Pack",
    "stock_quantity": 99
  },
  {
    "product_id": 89,
    "product_name": "Suede Desert Boots",
    "product_price": 2599,
    "product_description": "Smart-casual lace-up ankle boots crafted from soft faux suede.",
    "product_category": "Footwear",
    "product_image": "https://placehold.co/600x400?text=Desert+Boots",
    "stock_quantity": 22
  },
  {
    "product_id": 90,
    "product_name": "Jigsaw Puzzle 1000 Pieces",
    "product_price": 699,
    "product_description": "Scenic landscape cardboard jigsaw puzzle for adults and teens.",
    "product_category": "Toys & Games",
    "product_image": "https://placehold.co/600x400?text=Jigsaw+Puzzle",
    "stock_quantity": 36
  },
  {
    "product_id": 91,
    "product_name": "Tripod Stand for Phone",
    "product_price": 749,
    "product_description": "Adjustable aluminium tripod with Bluetooth remote for photos and vlogging.",
    "product_category": "Electronics",
    "product_image": "https://placehold.co/600x400?text=Phone+Tripod",
    "stock_quantity": 51
  },
  {
    "product_id": 92,
    "product_name": "Denim Utility Jacket",
    "product_price": 2299,
    "product_description": "Mid-weight washed denim jacket with button closure and chest pockets.",
    "product_category": "Clothing",
    "product_image": "https://placehold.co/600x400?text=Denim+Jacket",
    "stock_quantity": 25
  },
  {
    "product_id": 93,
    "product_name": "Cast Iron Skillet 26cm",
    "product_price": 1599,
    "product_description": "Pre-seasoned heavy-duty skillet for searing, baking, and everyday cooking.",
    "product_category": "Home & Kitchen",
    "product_image": "https://placehold.co/600x400?text=Cast+Iron+Skillet",
    "stock_quantity": 28
  },
  {
    "product_id": 94,
    "product_name": "Sweat-Wicking Headband",
    "product_price": 199,
    "product_description": "Elastic athletic headband to keep sweat away during runs and workouts.",
    "product_category": "Sports & Fitness",
    "product_image": "https://placehold.co/600x400?text=Headband",
    "stock_quantity": 165
  },
  {
    "product_id": 95,
    "product_name": "1984 Paperback",
    "product_price": 250,
    "product_description": "Iconic dystopian novel about surveillance, truth, and freedom.",
    "product_category": "Books",
    "product_image": "https://placehold.co/600x400?text=1984+Book",
    "stock_quantity": 114
  },
  {
    "product_id": 96,
    "product_name": "Cable Organizer Pouch",
    "product_price": 499,
    "product_description": "Zippered travel pouch to neatly store chargers, earbuds, and flash drives.",
    "product_category": "Accessories",
    "product_image": "https://placehold.co/600x400?text=Cable+Pouch",
    "stock_quantity": 80
  },
  {
    "product_id": 97,
    "product_name": "Highlighter Pastel Set",
    "product_price": 229,
    "product_description": "Pack of 6 chisel-tip pastel highlighters that do not bleed through paper.",
    "product_category": "Stationery",
    "product_image": "https://placehold.co/600x400?text=Pastel+Highlighters",
    "stock_quantity": 148
  },
  {
    "product_id": 98,
    "product_name": "Peanut Butter Crunchy 500g",
    "product_price": 269,
    "product_description": "Unsweetened high-protein peanut butter made from roasted peanuts.",
    "product_category": "Grocery",
    "product_image": "https://placehold.co/600x400?text=Peanut+Butter",
    "stock_quantity": 102
  },
  {
    "product_id": 99,
    "product_name": "Nail Care Grooming Kit",
    "product_price": 349,
    "product_description": "7-piece stainless steel manicure set housed in a compact travel case.",
    "product_category": "Beauty & Personal Care",
    "product_image": "https://placehold.co/600x400?text=Nail+Care+Kit",
    "stock_quantity": 67
  },
  {
    "product_id": 100,
    "product_name": "Remote Control Stunt Car",
    "product_price": 1199,
    "product_description": "Rechargeable 360-degree rotating RC car with durable rubber tires.",
    "product_category": "Toys & Games",
    "product_image": "https://placehold.co/600x400?text=RC+Stunt+Car",
    "stock_quantity": 33
  }
];

export default products;