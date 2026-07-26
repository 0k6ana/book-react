"use client";

import dynamic from "next/dynamic";

const StoreMapInner = dynamic(() => import("../StoreMapInner/StoreMapInner"), {
  ssr: false,
});

export default function StoreMap() {
  return <StoreMapInner />;
}
