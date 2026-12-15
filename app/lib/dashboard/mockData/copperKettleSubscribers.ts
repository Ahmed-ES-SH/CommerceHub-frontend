import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";

/*
  Copper Kettle's newsletter subscribers, newest first: 37 people, as build
  notes 21 say. All sign-ups are invented. Some of the people are customers
  from the sample orders.
*/
const signUps: readonly (readonly [email: string, subscribedAt: string])[] = [
  ["lina.farouk@example.com", "2026-12-11T16:24:00Z"],
  ["hannah.weber@example.com", "2026-12-10T11:05:00Z"],
  ["sam.carter@example.com", "2026-12-09T13:48:00Z"],
  ["youssef.adly@example.com", "2026-12-07T10:31:00Z"],
  ["maya.lind@example.com", "2026-12-06T15:12:00Z"],
  ["grace.miller@example.com", "2026-12-04T14:40:00Z"],
  ["huda.samir@example.com", "2026-12-03T09:57:00Z"],
  ["peter.novak@example.com", "2026-12-02T12:20:00Z"],
  ["salma.reda@example.com", "2026-12-01T08:43:00Z"],
  ["omar.khaled@example.com", "2026-11-30T13:15:00Z"],
  ["mona.hassan@example.com", "2026-11-28T10:36:00Z"],
  ["adam.reed@example.com", "2026-11-27T14:09:00Z"],
  ["ines.moreau@example.com", "2026-11-25T11:52:00Z"],
  ["julia.stone@example.com", "2026-11-24T15:27:00Z"],
  ["tomas.berg@example.com", "2026-11-22T09:18:00Z"],
  ["rami.aziz@example.com", "2026-11-21T12:44:00Z"],
  ["farah.nasser@example.com", "2026-11-19T10:02:00Z"],
  ["theo.grant@example.com", "2026-11-18T13:33:00Z"],
  ["lucia.romano@example.com", "2026-11-16T08:55:00Z"],
  ["eva.lind@example.com", "2026-11-15T14:21:00Z"],
  ["khaled.mostafa@example.com", "2026-11-13T11:16:00Z"],
  ["nour.adel@example.com", "2026-11-12T09:39:00Z"],
  ["alexandra.papadopoulou.ceramics@example.com", "2026-11-10T15:50:00Z"],
  ["ben.hartley@example.com", "2026-11-08T12:07:00Z"],
  ["dina.sabry@example.com", "2026-11-07T10:48:00Z"],
  ["oliver.kent@example.com", "2026-11-05T14:35:00Z"],
  ["marta.silva@example.com", "2026-11-03T09:26:00Z"],
  ["hassan.elbaz@example.com", "2026-11-01T13:01:00Z"],
  ["freya.holm@example.com", "2026-10-30T11:43:00Z"],
  ["jonas.keller@example.com", "2026-10-28T15:08:00Z"],
  ["reem.tawfik@example.com", "2026-10-26T08:32:00Z"],
  ["claire.dubois@example.com", "2026-10-24T12:59:00Z"],
  ["ali.mansoor@example.com", "2026-10-21T10:14:00Z"],
  ["sophie.lang@example.com", "2026-10-19T14:52:00Z"],
  ["daniel.frost@example.com", "2026-10-16T09:05:00Z"],
  ["yara.hamdi@example.com", "2026-10-14T13:37:00Z"],
  ["martin.cole@example.com", "2026-10-12T11:28:00Z"],
];

function toSubscribers(rows: typeof signUps, prefix: string): Subscriber[] {
  return rows.map(([email, subscribed_at], index) => ({
    id: `${prefix}-${index + 1}`,
    email,
    subscribed_at,
  }));
}

export const copperKettleSubscribers = toSubscribers(signUps, "sub");

/** Visitors of the demo who signed up themselves, so the demo seller may not see them. */
export const realSubscribers = toSubscribers(
  [
    ["evan.brooks@example.com", "2026-12-12T09:12:00Z"],
    ["priya.shah@example.com", "2026-12-11T18:46:00Z"],
  ],
  "sub-real",
);
