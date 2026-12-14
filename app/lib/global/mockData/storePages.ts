import type {
  BannerSectionProps,
  CategoriesGridSectionProps,
  FaqSectionProps,
  FeaturedSectionProps,
  HeroSectionProps,
  NewsletterCtaSectionProps,
  ProductGridSectionProps,
  StoreSectionInput,
} from "@/app/lib/global/storeSections/storeSectionSchemas";

/*
  Each demo store's published landing page (spec 5.2): an ordered list of
  `{ id, type, props }`, as `store_pages.published_sections` would hold it,
  with the props and limits of data-model.md "Landing page section".
  The copy is the vendors' own, so it stays in English on /ar.
  Only app/helpers/website/getStore.ts reads this file.
*/
export type MockStorePage = { published_at: string; sections: StoreSectionInput[] };

/** A demo hero has no button and no section photo, so both stay null. */
const hero = (id: string, props: Pick<HeroSectionProps, "heading" | "subheading">): StoreSectionInput => ({
  id,
  type: "hero",
  props: { ...props, cta_label: null, cta_href: null, image_key: null },
});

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

const categoriesGrid = (id: string, props: CategoriesGridSectionProps): StoreSectionInput => ({
  id,
  type: "categories_grid",
  props,
});

/** The paragraph list is the demo's way of writing the body; a blank line separates them. */
const textImage = (
  id: string,
  heading: string,
  paragraphs: string[],
  photo?: { key: string; side: "left" | "right" },
): StoreSectionInput => ({
  id,
  type: "text_image",
  props: {
    heading,
    body: paragraphs.join("\n\n"),
    image_key: photo?.key ?? null,
    image_side: photo?.side ?? null,
  },
});

/** A banner shows the seller's line on the store's own fill, with a button of its own. */
const banner = (id: string, props: BannerSectionProps): StoreSectionInput => ({
  id,
  type: "banner",
  props,
});

/** The questions the store answers on its own page. */
const faq = (id: string, props: FaqSectionProps): StoreSectionInput => ({
  id,
  type: "faq",
  props,
});

const newsletterCta = (id: string, props: NewsletterCtaSectionProps): StoreSectionInput => ({
  id,
  type: "newsletter_cta",
  props,
});

export const storePages: Record<string, MockStorePage> = {
  "northwind-knits": {
    published_at: "2026-11-28T09:00:00Z",
    sections: [
      hero("nk-hero", {
        heading: "Wool that outlasts the winter",
        subheading:
          "Merino and lambswool knitwear, made in runs of forty on two old machines in a mill town by the sea.",
      }),
      featured("nk-featured", {
        heading: "On the needles this month",
        lede: "Three pieces we knit more of every week, because they keep selling out.",
        product_slugs: ["merino-hoodie", "lambswool-scarf", "ribbed-wool-beanie"],
      }),
      grid("nk-grid", { heading: "Everything we knit", lede: null, show_filter: true }),
      textImage("nk-about", "Small runs, on purpose", [
        "We started Northwind with one second-hand knitting machine and a box of undyed merino. Four years on we have two machines and still knit every piece to order in small batches.",
        "Small runs mean less waste and the odd colour that never comes back. If you miss one, write to us and we will tell you when the next batch is on the needles.",
      ]),
      newsletterCta("nk-news", {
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
        heading: "Loose leaf, weighed by hand",
        subheading: "Green and black teas from six small gardens, packed in tins and pouches the week they arrive.",
      }),
      textImage("st-about", "Brew it slowly", [
        "Every tea we sell comes with its own brewing note: how hot, how long and how many times the leaves will take water again. Most of our greens are good for three pots.",
        "We buy small lots from gardens we know by name, so the list changes with the seasons. When a tea runs out, it is gone until next year's picking.",
      ]),
      featured("st-featured", {
        heading: "On the counter",
        lede: "What we are drinking in the shop this week.",
        product_slugs: ["sencha-100-g-tin", "jasmine-pearls", "cast-iron-teapot"],
      }),
      grid("st-grid", { heading: "The whole tea shelf", lede: "Teas, teapots and a few cups to drink from.", show_filter: true }),
      newsletterCta("st-news", {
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
        heading: "Made on the wheel, fired twice",
        subheading: "Mugs, bowls and plates thrown by hand in a two-person studio. No two pieces come out of the kiln quite alike.",
      }),
      categoriesGrid("ck-categories", {
        heading: "What we make",
        category_ids: ["31", "32", "33"],
      }),
      banner("ck-banner", {
        text: "Small glaze flaw, lower price. Our seconds mugs are on the shelf.",
        cta_label: "See the seconds",
        cta_href: "/s/copper-kettle?category=mugs-and-cups",
      }),
      textImage(
        "ck-story",
        "From clay to cup in three weeks",
        [
          "We throw in small batches, so a mug you buy today was clay three weeks ago.",
          "Each piece dries slowly and is fired once. Then we glaze it and fire it again, in the one gas kiln we light every Thursday.",
        ],
        { key: "p301-img-1", side: "left" },
      ),
      faq("ck-faq", {
        heading: "Questions we hear a lot",
        items: [
          {
            question: "Can I put these in the dishwasher?",
            answer: "Yes. Everything is dishwasher safe and made to be used every day.",
          },
          {
            question: "What are seconds?",
            answer:
              "Pieces with a small glaze flaw. They cost less, and they still hold coffee just fine.",
          },
          {
            question: "Why does my mug look a little different from the photo?",
            answer: "We throw every piece by hand, so no two come out of the kiln quite alike.",
          },
          {
            question: "When do new pieces arrive?",
            answer: "We fire the kiln every Thursday. New pieces go on the shelf after that.",
          },
          {
            question: "How much is shipping?",
            answer:
              "$15.00 per order. It is free when your items come to $300.00 or more after discounts.",
          },
        ],
      }),
      featured("ck-featured", {
        heading: "Fresh from the kiln",
        lede: "This week's firing, glazed in speckled oat and iron red.",
        product_slugs: ["speckled-stoneware-mug", "ramen-bowl", "dinner-plates-set-of-4", "bud-vase"],
      }),
      grid("ck-grid", { heading: "The whole shelf", lede: "Everything we have in stock, from espresso cups to serving bowls.", show_filter: true }),
      textImage("ck-about", "Two potters, one kiln", [
        "Copper Kettle is Maren and Jo, a wheel each and one gas kiln we fire every Thursday. We throw in small batches, so a mug you buy today was clay three weeks ago.",
        "Everything is dishwasher safe and made to be used every day. Pieces with small glaze flaws go on the shelf as seconds, at a lower price, because they still hold coffee just fine.",
      ]),
      newsletterCta("ck-news", {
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
        heading: "Good paper, honest pens",
        subheading: "Notebooks, pens and desk goods we use ourselves, chosen for paper that takes fountain-pen ink without a fight.",
      }),
      grid("pp-grid", { heading: "On the desk", lede: null, show_filter: true }),
      featured("pp-featured", {
        heading: "Staff picks",
        lede: "The three things on every desk in our back office.",
        product_slugs: ["field-notebook-dot-grid", "demonstrator-fountain-pen", "cedar-pencils-set-of-6"],
      }),
      textImage("pp-about", "Why paper still matters", [
        "We test every notebook with a broad fountain-pen nib before it goes on the shelf. If the ink feathers or shows through, we don't stock it.",
      ]),
      newsletterCta("pp-news", {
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
        heading: "Desk tech that just works",
        subheading: "Cables, chargers and small gadgets, tested on our own desks before they reach yours.",
      }),
      featured("bb-featured", {
        heading: "Most plugged in",
        lede: null,
        product_slugs: ["braided-usb-c-cable", "gan-charger-65-w", "compact-mechanical-keyboard"],
      }),
      grid("bb-grid", { heading: "All the gear", lede: "Filter by what you need to plug in.", show_filter: true }),
      newsletterCta("bb-news", {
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
        heading: "Plants that come home potted",
        subheading: "Houseplants grown in our greenhouse and potted in clay we throw ourselves, ready for your windowsill.",
      }),
      featured("mm-featured", {
        heading: "Easy to keep alive",
        lede: "Three plants that forgive a missed watering.",
        product_slugs: ["pothos-in-a-clay-pot", "snake-plant-30-cm", "golden-barrel-cactus"],
      }),
      textImage("mm-about", "From greenhouse to windowsill", [
        "Every plant is grown on in our greenhouse for at least a season before it is potted. Each pot is thrown, fired and left unglazed outside so the clay can breathe.",
        "Each order comes with a care card for that plant: light, water and what to do when the leaves start to droop.",
      ]),
      grid("mm-grid", { heading: "Plants and tools", lede: null, show_filter: true }),
      newsletterCta("mm-news", {
        heading: "Seasonal care notes",
        body: "Four emails a year on what your plants need as the light changes.",
        button_label: "Get the notes",
      }),
    ],
  },
};
