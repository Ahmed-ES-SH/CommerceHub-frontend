import type {
  FeaturedSectionProps,
  HeroSectionProps,
  NewsletterSectionProps,
  ProductGridSectionProps,
  StoreSectionInput,
  TextSectionProps,
} from "@/app/lib/website/types";

/*
  Each demo store's published landing page (spec 5.2): an ordered list of
  `{ id, type, props }`, as `store_pages.published_sections` would hold it.
  The copy is the vendors' own, so it stays in English on /ar.
  Only app/helpers/website/getStore.ts reads this file.
*/
export type MockStorePage = { published_at: string; sections: StoreSectionInput[] };

const hero = (id: string, props: HeroSectionProps): StoreSectionInput => ({ id, type: "hero", props });
const featured = (id: string, props: FeaturedSectionProps): StoreSectionInput => ({
  id,
  type: "featured_products",
  props,
});
const grid = (id: string, props: ProductGridSectionProps): StoreSectionInput => ({
  id,
  type: "product_grid",
  props,
});
const text = (id: string, props: TextSectionProps): StoreSectionInput => ({ id, type: "text", props });
const newsletter = (id: string, props: NewsletterSectionProps): StoreSectionInput => ({
  id,
  type: "newsletter",
  props,
});

export const storePages: Record<string, MockStorePage> = {
  "northwind-knits": {
    published_at: "2026-11-28T09:00:00Z",
    sections: [
      hero("nk-hero", {
        headline: "Wool that outlasts the winter",
        subtext: "Merino and lambswool knitwear, made in runs of forty on two old machines in a mill town by the sea.",
      }),
      featured("nk-featured", {
        heading: "On the needles this month",
        lede: "Three pieces we knit more of every week, because they keep selling out.",
        product_slugs: ["merino-hoodie", "lambswool-scarf", "ribbed-wool-beanie"],
      }),
      grid("nk-grid", { heading: "Everything we knit", lede: null, show_filter: true }),
      text("nk-about", {
        heading: "Small runs, on purpose",
        paragraphs: [
          "We started Northwind with one second-hand knitting machine and a box of undyed merino. Four years on we have two machines and still knit every piece to order in small batches.",
          "Small runs mean less waste and the odd colour that never comes back. If you miss one, write to us and we will tell you when the next batch is on the needles.",
        ],
      }),
      newsletter("nk-news", {
        heading: "Hear when a batch is ready",
        body: "One short email when new colours come off the machine. No more than twice a month.",
        button_label: "Sign me up",
      }),
    ],
  },
  "salt-lane-tea": {
    published_at: "2026-11-30T09:00:00Z",
    sections: [
      hero("st-hero", {
        headline: "Loose leaf, weighed by hand",
        subtext: "Green and black teas from six small gardens, packed in tins and pouches the week they arrive.",
      }),
      text("st-about", {
        heading: "Brew it slowly",
        paragraphs: [
          "Every tea we sell comes with its own brewing note: how hot, how long and how many times the leaves will take water again. Most of our greens are good for three pots.",
          "We buy small lots from gardens we know by name, so the list changes with the seasons. When a tea runs out, it is gone until next year's picking.",
        ],
      }),
      featured("st-featured", {
        heading: "On the counter",
        lede: "What we are drinking in the shop this week.",
        product_slugs: ["sencha-100-g-tin", "jasmine-pearls", "cast-iron-teapot"],
      }),
      grid("st-grid", { heading: "The whole tea shelf", lede: "Teas, teapots and a few cups to drink from.", show_filter: true }),
      newsletter("st-news", {
        heading: "First flush, first to know",
        body: "A note each season when the new harvest lands. Brewing tips included.",
        button_label: "Join the list",
      }),
    ],
  },
  "copper-kettle": {
    published_at: "2026-12-02T09:00:00Z",
    sections: [
      hero("ck-hero", {
        headline: "Made on the wheel, fired twice",
        subtext: "Mugs, bowls and plates thrown by hand in a two-person studio. No two pieces come out of the kiln quite alike.",
      }),
      featured("ck-featured", {
        heading: "Fresh from the kiln",
        lede: "This week's firing, glazed in speckled oat and iron red.",
        product_slugs: ["speckled-stoneware-mug", "ramen-bowl", "dinner-plates-set-of-4", "bud-vase"],
      }),
      grid("ck-grid", { heading: "The whole shelf", lede: "Everything we have in stock, from espresso cups to serving bowls.", show_filter: true }),
      text("ck-about", {
        heading: "Two potters, one kiln",
        paragraphs: [
          "Copper Kettle is Maren and Jo, a wheel each and one gas kiln we fire every Thursday. We throw in small batches, so a mug you buy today was clay three weeks ago.",
          "Everything is dishwasher safe and made to be used every day. Pieces with small glaze flaws go on the shelf as seconds, at a lower price, because they still hold coffee just fine.",
        ],
      }),
      newsletter("ck-news", {
        heading: "Hear about the next firing",
        body: "One email when a new batch comes out of the kiln. Seconds go to the list first.",
        button_label: "Sign me up",
      }),
    ],
  },
  "paper-and-pine": {
    published_at: "2026-11-25T09:00:00Z",
    sections: [
      hero("pp-hero", {
        headline: "Good paper, honest pens",
        subtext: "Notebooks, pens and desk goods we use ourselves, chosen for paper that takes fountain-pen ink without a fight.",
      }),
      grid("pp-grid", { heading: "On the desk", lede: null, show_filter: true }),
      featured("pp-featured", {
        heading: "Staff picks",
        lede: "The three things on every desk in our back office.",
        product_slugs: ["field-notebook-dot-grid", "demonstrator-fountain-pen", "cedar-pencils-set-of-6"],
      }),
      text("pp-about", {
        heading: "Why paper still matters",
        paragraphs: [
          "We test every notebook with a broad fountain-pen nib before it goes on the shelf. If the ink feathers or shows through, we don't stock it.",
        ],
      }),
      newsletter("pp-news", {
        heading: "Letters from the desk",
        body: "A monthly note on new paper, pens worth trying and how we use them.",
        button_label: "Subscribe",
      }),
    ],
  },
  "byte-bazaar": {
    published_at: "2026-12-01T09:00:00Z",
    sections: [
      hero("bb-hero", {
        headline: "Desk tech that just works",
        subtext: "Cables, chargers and small gadgets, tested on our own desks before they reach yours.",
      }),
      featured("bb-featured", {
        heading: "Most plugged in",
        lede: null,
        product_slugs: ["braided-usb-c-cable", "gan-charger-65-w", "compact-mechanical-keyboard"],
      }),
      grid("bb-grid", { heading: "All the gear", lede: "Filter by what you need to plug in.", show_filter: true }),
      newsletter("bb-news", {
        heading: "Restock alerts",
        body: "One email when sold-out gear is back. Nothing else.",
        button_label: "Alert me",
      }),
    ],
  },
  "moss-and-mortar": {
    published_at: "2026-11-27T09:00:00Z",
    sections: [
      hero("mm-hero", {
        headline: "Plants that come home potted",
        subtext: "Houseplants grown in our greenhouse and potted in clay we throw ourselves, ready for your windowsill.",
      }),
      featured("mm-featured", {
        heading: "Easy to keep alive",
        lede: "Three plants that forgive a missed watering.",
        product_slugs: ["pothos-in-a-clay-pot", "snake-plant-30-cm", "golden-barrel-cactus"],
      }),
      text("mm-about", {
        heading: "From greenhouse to windowsill",
        paragraphs: [
          "Every plant is grown on in our greenhouse for at least a season before it is potted. Each pot is thrown, fired and left unglazed outside so the clay can breathe.",
          "Each order comes with a care card for that plant: light, water and what to do when the leaves start to droop.",
        ],
      }),
      grid("mm-grid", { heading: "Plants and tools", lede: null, show_filter: true }),
      newsletter("mm-news", {
        heading: "Seasonal care notes",
        body: "Four emails a year on what your plants need as the light changes.",
        button_label: "Get the notes",
      }),
    ],
  },
};
