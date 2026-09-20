import { getServiceById, getServiceFocus, services } from "@/content/services";
import { renderSocialCard } from "@/lib/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} service`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

/** Branded social preview card for each service detail page. */
export default async function ServiceOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    return renderSocialCard({
      title: siteConfig.name,
      footerRight: "EXPLORE SERVICES",
    });
  }

  return renderSocialCard({
    title: service.title,
    pill: getServiceFocus(service).join(" · ").toUpperCase(),
    footerRight: "EXPLORE SERVICE",
  });
}
