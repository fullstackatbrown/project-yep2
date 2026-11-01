"use client";

import type { MarketplaceBusiness } from "./marketplace-types";

type Props = {
  businesses: MarketplaceBusiness[];
};

export default function Marketplace({ businesses }: Props) {
  return <div>{businesses[0]?.name}</div>;
}