type ProductPhoto = {
  /** Unsplash photo id. */
  id: string;
  /** Focal point and zoom, for a photo whose subject is off centre. */
  focus?: { x: number; y: number; zoom: number };
};

/*
  Each product's own photo, by product slug: the one its card shows, and the
  source for its close-up gallery photos. Picked by eye from Unsplash
  (https://unsplash.com/license) on 2026-12-15. "Stand-in" marks a photo from
  the right aisle that doesn't show the product itself; replace those first.
*/
export const productPhotos: Record<string, ProductPhoto> = {
  // ---- Northwind Knits ----
  "merino-hoodie": { id: "1556821840-3a63f95609a7" },
  "ribbed-wool-beanie": { id: "1576871337632-b9aef4c17ab9" },
  "lambswool-scarf": { id: "1457545195570-67f207084966" },
  "cable-knit-cardigan": { id: "1601379327928-bedfaf9da2d0" },
  "merino-crew-socks": { id: "1582966772680-860e372bb558" },
  "fingerless-mittens": { id: "1584670747417-594a9412fba5" }, // stand-in
  "wool-throw-blanket": { id: "1578500494198-246f612d3b3d" },
  "alpaca-bobble-hat": { id: "1516762689617-e1cffcef479d" }, // stand-in
  "chunky-knit-snood": { id: "1520903920243-00d872a2d1c9" },
  "lined-wool-mittens": { id: "1580331451062-99ff652288d7" }, // stand-in
  "ragg-wool-boot-socks": { id: "1586350977771-b3b0abd50c82" },
  "merino-quarter-zip": { id: "1608739872119-f78feab7f976" },
  // ---- Salt Lane Tea ----
  "sencha-100-g-tin": { id: "1627435601361-ec25f5b1d0e5" },
  "assam-breakfast": { id: "1571934811356-5cc061b6821f" },
  "celadon-tea-mug": { id: "1495100497150-fe209c585f50" },
  genmaicha: { id: "1582793988951-9aed5509eb97" },
  "earl-grey-100-g-tin": { id: "1576092768241-dec231879fc3" },
  "jasmine-pearls": { id: "1547825407-2d060104b7f8" },
  "whole-chamomile": { id: "1563822249548-9a72b6353cd1" },
  "cast-iron-teapot": { id: "1564890369478-c89ca6d9cde9" },
  "glass-tea-caddy": { id: "1563911892437-1feda0179e1b" },
  "five-tea-sampler": { id: "1597481499750-3e6b22637e12" },
  hojicha: { id: "1523906630133-f6934a1ab2b9" },
  "tea-for-one-teapot": { id: "1558160074-4d7d8bdf4256" },
  // ---- Copper Kettle ----
  "speckled-stoneware-mug": { id: "1610701596007-11502861dcfa" },
  "ramen-bowl": { id: "1591814468924-caf88d1232e1" },
  "dinner-plates-set-of-4": { id: "1578749556568-bc2c40e68b61" },
  "espresso-cups-pair": { id: "1590422749897-47036da0b0ff" },
  "wide-serving-bowl": { id: "1610701596061-2ecf227e85b2" },
  "side-plates-set-of-4": { id: "1578749556568-bc2c40e68b61" },
  "pouring-jug": { id: "1612196808214-b8e1d6145a8c" }, // stand-in
  "bud-vase": { id: "1565193566173-7a0ee3dbe261" },
  "tall-latte-mug": { id: "1514228742587-6b1558fcca3d" },
  "cereal-bowls-pair": { id: "1603199506016-b9a594b593c0" },
  "pasta-plates-pair": { id: "1610701596061-2ecf227e85b2" },
  "handleless-tea-cup": { id: "1525974160448-038dacadcc71" },
  "lidded-salt-pig": { id: "1493106641515-6b5631de4bb9" }, // stand-in
  "seconds-mug": { id: "1517256064527-09c73fc73e38" },
  "stacking-planter": { id: "1519336056116-bc0f1771dec8" }, // stand-in
  "footed-fruit-bowl": { id: "1610701596061-2ecf227e85b2" }, // stand-in
  // ---- Paper & Pine ----
  "field-notebook-dot-grid": { id: "1531346878377-a5be20888e57" },
  "brass-bolt-action-pen": { id: "1585336261022-680e295ce3fe" },
  "enamel-pencil-mug": { id: "1572119865084-43c285814d63" },
  "clothbound-lined-journal": { id: "1528938102132-4a9276b8e320" },
  "cedar-pencils-set-of-6": { id: "1513542789411-b6a5d4f31634" },
  "steel-ruler-30-cm": { id: "1452860606245-08befc0ff44b" }, // stand-in
  "letter-paper-and-envelopes": { id: "1517842645767-c639042777db" },
  "demonstrator-fountain-pen": { id: "1455390582262-044cdead277a" },
  "clamp-desk-lamp": { id: "1507473885765-e6ed057f782c" },
  "pocket-notebooks-3-pack": { id: "1501618669935-18b6ecb13d6d" },
  "gel-pens-4-colors": { id: "1456735190827-d1262f71b8a3" },
  "concrete-pen-pot": { id: "1583485088034-697b5bc54ccd" }, // stand-in
  // ---- Byte Bazaar ----
  "braided-usb-c-cable": { id: "1492107376256-4026437926cd" },
  "gan-charger-65-w": { id: "1583863788434-e58a36330cf0" },
  "heated-mug-warmer": { id: "1544787219-7f47ccb76574" }, // stand-in
  "quiet-wireless-mouse": { id: "1527864550417-7fd91fc51a46" },
  "compact-mechanical-keyboard": { id: "1618384887929-16ec33fab9ef" },
  "over-ear-headphones": { id: "1505740420928-5e560c06d30e" },
  "usb-c-to-lightning-cable": { id: "1492107376256-4026437926cd" },
  "power-bank-10000-mah": { id: "1609091839311-d5365f9ff1c5" },
  "monitor-light-bar": { id: "1593642632559-0c6d3fc62b89" }, // stand-in
  "cable-tidy-kit": { id: "1615526675159-e248c3021d3f" }, // stand-in
  "travel-charger-4-ports": { id: "1600490722773-35753aea6332" },
  "wired-earbuds": { id: "1563014959-7aaa83350992" },
  // ---- Moss & Mortar ----
  "pothos-in-a-clay-pot": { id: "1530968464165-7a1861cbaf9f" },
  "snake-plant-30-cm": { id: "1593482892290-f54927ae1bb6" },
  "copper-watering-can": {
    id: "1516253593875-bd7ba052fbc5",
    focus: { x: 0.58, y: 0.9, zoom: 3 },
  },
  "golden-barrel-cactus": { id: "1463936575829-25148e1db1b8" },
  "monstera-40-cm": { id: "1614594975525-e45190c55d0b" },
  "hand-thrown-terracotta-pot": { id: "1519336056116-bc0f1771dec8" },
  "ash-handled-trowel": { id: "1416879595882-3373a0480b5b" },
  "herb-seed-kit": { id: "1523348837708-15d4a09cfac2" },
  "zz-plant-35-cm": { id: "1632207691143-643e2a9a9361" },
  "mini-cactus-clay-cup": { id: "1459411552884-841db9b3cc2a" },
  "brass-plant-mister": { id: "1572688484438-313a6e50c333" }, // stand-in
};
