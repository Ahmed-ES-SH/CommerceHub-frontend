import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  Free Unsplash photos (https://unsplash.com/license), grouped by subject.
  Every URL was checked to answer HTTP 200 on 2026-12-10. The home page shows
  line icons, not photos; these are for the product page and storefront hero.
*/
const pools = {
  mug: [
    "1514228742587-6b1558fcca3d",
    "1517256064527-09c73fc73e38",
    "1572119865084-43c285814d63",
    "1511920170033-f8396924c348",
    "1495474472287-4d71bcdd2085",
    "1509042239860-f550ce710b93",
    "1577937927133-66ef06acdf18",
    "1481833761820-0509d3217039",
  ],
  ceramic: [
    "1610701596007-11502861dcfa",
    "1578749556568-bc2c40e68b61",
    "1565193566173-7a0ee3dbe261",
    "1493106641515-6b5631de4bb9",
    "1603199506016-b9a594b593c0",
    "1612196808214-b8e1d6145a8c",
    "1590422749897-47036da0b0ff",
    "1615486511484-92e172cc4fe0",
    "1525974160448-038dacadcc71",
  ],
  tea: [
    "1556679343-c7306c1976bc",
    "1564890369478-c89ca6d9cde9",
    "1597481499750-3e6b22637e12",
    "1576092768241-dec231879fc3",
    "1558160074-4d7d8bdf4256",
    "1571934811356-5cc061b6821f",
    "1563822249548-9a72b6353cd1",
    "1594631252845-29fc4cc8cde9",
    "1627435601361-ec25f5b1d0e5",
    "1544787219-7f47ccb76574",
    "1505576399279-565b52d4ac71",
  ],
  knit: [
    "1576566588028-4147f3842f27",
    "1620799140408-edc6dcb6d633",
    "1608234807905-4466023792f5",
    "1434389677669-e08b4cac3105",
    "1511499767150-a48a237f0083",
    "1584670747417-594a9412fba5",
    "1578587018452-892bacefd3f2",
    "1601924994987-69e26d50dc26",
    "1610652492500-ded49ceeb378",
    "1520903920243-00d872a2d1c9",
    "1574180566232-aaad1b5b8450",
    "1517841905240-472988babdf9",
  ],
  paper: [
    "1531346878377-a5be20888e57",
    "1517842645767-c639042777db",
    "1544816155-12df9643f363",
    "1506784365847-bbad939e9335",
    "1455390582262-044cdead277a",
    "1583485088034-697b5bc54ccd",
    "1586075010923-2dd4570fb338",
    "1513542789411-b6a5d4f31634",
    "1456735190827-d1262f71b8a3",
    "1585336261022-680e295ce3fe",
  ],
  tech: [
    "1583394838336-acd977736f90",
    "1588872657578-7efd1f1555ed",
    "1615526675159-e248c3021d3f",
    "1587829741301-dc798b83add3",
    "1625948515291-69613efd103f",
    "1527864550417-7fd91fc51a46",
    "1618384887929-16ec33fab9ef",
    "1593642632559-0c6d3fc62b89",
    "1505740420928-5e560c06d30e",
    "1546868871-7041f2a55e12",
    "1609091839311-d5365f9ff1c5",
    "1558618666-fcd25c85cd64",
  ],
  plant: [
    "1485955900006-10f4d324d411",
    "1459411552884-841db9b3cc2a",
    "1463936575829-25148e1db1b8",
    "1416879595882-3373a0480b5b",
    "1501004318641-b39e6451bec6",
    "1509423350716-97f9360b4e09",
    "1512428813834-c702c7702b78",
    "1446071103084-c257b5f70672",
    "1453904300235-0f2f60b15b5d",
    "1520412099551-62b6bafeb5bb",
    "1530968464165-7a1861cbaf9f",
    "1614594975525-e45190c55d0b",
    "1593691509543-c55fb32d8de5",
    "1491147334573-44cbb4602074",
    "1462536943532-57a629f6cc60",
    "1525498128493-380d1990a112",
  ],
} as const;

export type PhotoPool = keyof typeof pools;

const SIZE = { width: 1200, height: 1200 };

function photoUrl(id: string, width: number, height: number): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&q=80&auto=format&fit=crop`;
}

/** `count` photos from a pool, starting at `start` and wrapping round. */
export function poolPhotos(
  pool: PhotoPool,
  start: number,
  count: number,
  alt: string,
  idPrefix: string,
): ImageResource[] {
  const ids = pools[pool];
  return Array.from({ length: count }, (_, index) => ({
    id: `${idPrefix}-img-${index + 1}`,
    url: photoUrl(ids[(start + index) % ids.length], SIZE.width, SIZE.height),
    alt_text: alt,
    ...SIZE,
    sort_order: index,
  }));
}

/** A wide storefront hero photo: the last photo of a pool. */
export function heroPhoto(pool: PhotoPool, alt: string, idPrefix: string): ImageResource {
  const ids = pools[pool];
  return {
    id: `${idPrefix}-hero`,
    url: photoUrl(ids[ids.length - 1], 2400, 1000),
    alt_text: alt,
    width: 2400,
    height: 1000,
    sort_order: 0,
  };
}
