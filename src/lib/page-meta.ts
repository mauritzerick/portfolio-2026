import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
  profile = false,
}: {
  title: string;
  description: string;
  path: string;
  profile?: boolean;
}): Metadata {
  const socialTitle = `${title} · Mauritz Erick`;
  const shared = {
    title: socialTitle,
    description,
    url: path,
    siteName: "Mauritz Erick",
    locale: "en_AU",
  };

  return {
    title,
    description,
    openGraph: profile
      ? { ...shared, type: "profile", firstName: "Mauritz", lastName: "Erick" }
      : { ...shared, type: "website" },
  };
}
