"use client";

import { usePathname } from "next/navigation";
import Head from "next/head";

interface CanonicalUrlProps {
  customUrl?: string;
}

export default function CanonicalUrl({ customUrl }: CanonicalUrlProps) {
  const pathname = usePathname();
  const baseUrl = "https://unisonic.lk";
  const canonicalUrl = customUrl || `${baseUrl}${pathname}`;

  return (
    <Head>
      <link rel="canonical" href={canonicalUrl} />
    </Head>
  );
}
