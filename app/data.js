// The deals. Every row was read by the build agent on Friday 27 November 2026
// (Black Friday) in the named deals source, which names the store. Prices are the
// sale price and the list ("was") price the source showed; `url` is the product
// link the source itself published. `checked` is when this agent read the price.
// `newLow` is true only where the source itself called the price a lowest-ever.
// Nothing here is invented, guessed, or carried over from an earlier sale.
export const CHECKED_ON = '27 Nov 2026';
export const SOURCES = {
  popsci: 'Popular Science',
  toys: '9to5Toys',
  bestbuy: 'Best Buy',
  mashable: 'Mashable',
};

export const DEALS = [
  { id: 'dyson-v9', title: 'Dyson V9 Motorbar cordless vacuum', store: 'Amazon', category: 'Home & Cleaning', price: 269.95, was: 599.99, url: 'https://www.amazon.com/dp/B0HGNPTSMT', source: 'popsci' },
  { id: 'dyson-v15', title: 'Dyson V15 Detect cordless vacuum', store: 'Amazon', category: 'Home & Cleaning', price: 598.50, was: 849.99, url: 'https://www.amazon.com/dp/B0GXX8KQY7', source: 'popsci' },
  { id: 'shark-nevertouch', title: 'Shark PowerDetect NeverTouch robot vacuum and mop', store: 'Amazon', category: 'Home & Cleaning', price: 349.99, was: 899.99, url: 'https://www.amazon.com/dp/B0DDYZ4VK4', source: 'popsci' },
  { id: 'shark-navigator', title: 'Shark Navigator Lift-Away upright vacuum', store: 'Amazon', category: 'Home & Cleaning', price: 169.99, was: 299.99, url: 'https://www.amazon.com/dp/B08TT4YHG1', source: 'popsci' },
  { id: 'shark-flexstyle', title: 'Shark FlexStyle air styler', store: 'Amazon', category: 'Beauty & Personal Care', price: 229.99, was: 369.99, url: 'https://www.amazon.com/dp/B0B9ZMZ65C', source: 'popsci' },
  { id: 'dyson-airwrap', title: 'Dyson Airwrap i.d. multi-styler set', store: 'Amazon', category: 'Beauty & Personal Care', price: 499.99, was: 709.99, url: 'https://www.amazon.com/dp/B0GQD9Y72Z', source: 'popsci' },
  { id: 'dyson-supersonic', title: 'Dyson Supersonic Nural hair dryer', store: 'Amazon', category: 'Beauty & Personal Care', price: 349.99, was: 449.99, url: 'https://www.amazon.com/dp/B0HDVZK5KP', source: 'popsci' },
  { id: 'ninja-airfryer-xl', title: 'Ninja Air Fryer XL', store: 'Amazon', category: 'Kitchen', price: 89.99, was: 179.99, url: 'https://www.amazon.com/dp/B08QKTXT1N', source: 'popsci' },
  { id: 'breville-barista-express', title: 'Breville Barista Express espresso machine', store: 'Amazon', category: 'Kitchen', price: 494.95, was: 699.95, url: 'https://www.amazon.com/dp/B00CH9QWOU', source: 'popsci' },
  { id: 'breville-barista-pro', title: 'Breville Barista Pro espresso machine', store: 'Amazon', category: 'Kitchen', price: 629.95, was: 849.95, url: 'https://www.amazon.com/dp/B08133HX34', source: 'popsci' },
  { id: 'kitchenaid-artisan', title: 'KitchenAid Artisan 5-quart tilt-head stand mixer', store: 'Amazon', category: 'Kitchen', price: 349.00, was: 499.99, url: 'https://www.amazon.com/dp/B00007G309', source: 'popsci' },
  { id: 'kitchenaid-bowllift', title: 'KitchenAid 5.5-quart bowl-lift stand mixer', store: 'Amazon', category: 'Kitchen', price: 299.99, was: 499.99, url: 'https://www.amazon.com/dp/B0G8HN99MK', source: 'popsci' },
  { id: 'vitamix-propel-750', title: 'Vitamix Propel Series 750 blender', store: 'Amazon', category: 'Kitchen', price: 359.95, was: 629.95, url: 'https://www.amazon.com/dp/B0BWSJVTCJ', source: 'popsci' },
  { id: 'instant-pot-pro', title: 'Instant Pot Pro 6-quart pressure cooker', store: 'Amazon', category: 'Kitchen', price: 99.99, was: 169.99, url: 'https://www.amazon.com/dp/B08PQ2KWHS', source: 'popsci' },
  { id: 'lego-trex', title: 'LEGO Creator 3-in-1 T. rex', store: 'Amazon', category: 'Toys & Games', price: 41.99, was: 59.99, url: 'https://www.amazon.com/dp/B0CV21CH75', source: 'popsci' },
  { id: 'lego-battle-droid', title: 'LEGO Star Wars Battle Droid with STAP', store: 'Amazon', category: 'Toys & Games', price: 83.99, was: 139.99, url: 'https://www.amazon.com/dp/B0DRW6VY43', source: 'popsci' },
  { id: 'lego-bonsai', title: 'LEGO Botanicals Mini Bonsai Trees', store: 'Amazon', category: 'Toys & Games', price: 44.99, was: 64.99, url: 'https://www.amazon.com/dp/B0DRW8G3WK', source: 'popsci' },
  { id: 'lego-n1', title: "LEGO Star Wars The Mandalorian's N-1 Starfighter", store: 'Amazon', category: 'Toys & Games', price: 41.99, was: 59.99, url: 'https://www.amazon.com/dp/B09Q9848S5', source: 'popsci' },
  { id: 'beats-studio-pro', title: 'Beats Studio Pro headphones', store: 'Amazon', category: 'Audio', price: 149.00, was: 299.99, url: 'https://www.amazon.com/dp/B0C8PR4W22', source: 'popsci' },
  { id: 'sony-xm6', title: 'Sony WH-1000XM6 headphones', store: 'Amazon', category: 'Audio', price: 348.00, was: 459.99, url: 'https://www.amazon.com/dp/B0F3PT1VBL', source: 'popsci' },
  { id: 'bose-micro', title: 'Bose SoundLink Micro (2nd Gen) speaker', store: 'Amazon', category: 'Audio', price: 79.00, was: 129.00, url: 'https://www.amazon.com/dp/B0FF4RY23S', source: 'popsci' },
  { id: 'sonos-arc-ultra', title: 'Sonos Arc Ultra soundbar', store: 'Amazon', category: 'TV & Home Cinema', price: 849.00, was: 1099.00, url: 'https://www.amazon.com/dp/B0DFK28LBB', source: 'popsci' },
  { id: 'samsung-s90h', title: 'Samsung 77-inch S90H OLED TV', store: 'Amazon', category: 'TV & Home Cinema', price: 1897.99, was: 2797.99, url: 'https://www.amazon.com/dp/B0GPY2T4L2', source: 'popsci' },
  { id: 'hisense-u7', title: 'Hisense 75-inch U7 Mini-LED TV', store: 'Amazon', category: 'TV & Home Cinema', price: 997.99, was: 1999.99, url: 'https://www.amazon.com/dp/B0GR9NR9XV', source: 'popsci' },
  { id: 'roku-pro-oled', title: 'Roku 65-inch Pro Series LX OLED TV', store: 'Amazon', category: 'TV & Home Cinema', price: 1099.99, was: 1599.99, url: 'https://www.amazon.com/dp/B0H3X9ZGSR', source: 'popsci' },
  { id: 'samsung-frame', title: 'Samsung 65-inch The Frame TV (2025)', store: 'Amazon', category: 'TV & Home Cinema', price: 897.96, was: 1497.99, url: 'https://www.amazon.com/dp/B0DXMR856R', source: 'popsci' },
  { id: 'dji-pocket-3', title: 'DJI Osmo Pocket 3 Creator Combo', store: 'Amazon', category: 'Cameras & Drones', price: 466.00, was: 629.00, url: 'https://www.amazon.com/dp/B0CG19FGQ5', source: 'popsci' },
  { id: 'kindle-paperwhite', title: 'Kindle Paperwhite (16GB)', store: 'Amazon', category: 'Computing & Tablets', price: 129.99, was: 199.99, url: 'https://www.amazon.com/dp/B0CFPJYX7P', source: 'popsci' },
  { id: 'watch-se3', title: 'Apple Watch SE 3 (GPS, 40mm)', store: 'Amazon', category: 'Wearables & Fitness', price: 179.00, was: 249.00, url: 'https://www.amazon.com/dp/B0HJ9ZNRKT', source: 'mashable' },
  { id: 'fire-tv-stick-4k-plus', title: 'Amazon Fire TV Stick 4K Plus', store: 'Amazon', category: 'Smart Home', price: 29.99, was: 69.99, url: 'https://www.amazon.com/dp/B0F7Z4QZTT', source: 'popsci' },
  { id: 'ring-doorbell', title: 'Ring Battery Doorbell with Indoor Cam', store: 'Amazon', category: 'Smart Home', price: 49.99, was: 149.98, url: 'https://www.amazon.com/dp/B0H6GX9QQ6', source: 'popsci' },
  { id: 'blink-outdoor-4', title: 'Blink Outdoor 4 add-on camera', store: 'Amazon', category: 'Smart Home', price: 23.99, was: 69.99, url: 'https://www.amazon.com/dp/B0B1N7LJD3', source: 'popsci' },
  { id: 'ipad-pro-13-512', title: '13-inch M5 iPad Pro, 512GB', store: 'Amazon', category: 'Computing & Tablets', price: 1349.00, was: 1699.00, url: 'https://www.amazon.com/dp/B0FWD6SPL8', source: 'toys', newLow: true },
  { id: 'ipad-pro-11-256', title: '11-inch M5 iPad Pro, 256GB', store: 'Amazon', category: 'Computing & Tablets', price: 1099.00, was: 1199.00, url: 'https://www.amazon.com/dp/B0FWD1K669', source: 'toys' },
  { id: 'tcl-s4cf', title: 'TCL 65-inch S4CF 4K Fire TV', store: 'Best Buy', category: 'TV & Home Cinema', price: 229.99, was: 469.99, url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112', source: 'bestbuy' },
  { id: 'hp-omnibook-5', title: 'HP OmniBook 5 14-inch OLED touchscreen laptop', store: 'Best Buy', category: 'Computing & Tablets', price: 449.99, was: 799.99, url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110', source: 'bestbuy' },
  { id: 'sony-xm5', title: 'Sony WH-1000XM5 headphones', store: 'Best Buy', category: 'Audio', price: 169.00, was: 399.99, url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727', source: 'bestbuy' },
  { id: 'macbook-air-m5', title: 'Apple MacBook Air 13-inch, M5', store: 'Best Buy', category: 'Computing & Tablets', price: 1049.00, was: 1299.00, url: 'https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846', source: 'bestbuy' },
  { id: 'oura-ring-5', title: 'Oura Ring 5 smart ring', store: 'Best Buy', category: 'Wearables & Fitness', price: 299.00, was: 399.00, url: 'https://www.bestbuy.com/product/oura-ring-5-smart-ring-fitness-tracker-size-before-you-buy-with-or5-sizing-kit-size-8-stealth-2026/CT296X7JHW', source: 'bestbuy' },
  { id: 'insignia-f40', title: 'Insignia 40-inch F40 Series Fire TV', store: 'Best Buy', category: 'TV & Home Cinema', price: 89.99, was: 149.99, url: 'https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJKSFFJ', source: 'bestbuy' },
];

export const CATEGORIES = [
  'TV & Home Cinema', 'Audio', 'Computing & Tablets', 'Wearables & Fitness',
  'Smart Home', 'Kitchen', 'Home & Cleaning', 'Beauty & Personal Care',
  'Toys & Games', 'Cameras & Drones',
];

export const STORES = ['Amazon', 'Best Buy'];
