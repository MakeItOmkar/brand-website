# MakeIT4u service architecture

The service catalog is defined in `src/content/services.ts` and its UI-independent contract lives in `src/types/services.ts`. Presentation components should import the catalog or receive `ServiceCategory` values through props; they must not contain duplicated service copy.

Every service category supports:

- a stable `id`, title, short description, Lucide icon, and featured flag;
- a list of focused `items` with their own stable IDs and optional descriptions;
- an optional `cta` with label and href;
- optional typed `metadata` for future filtering, CMS fields, or API enrichment.

The eight initial categories are Design & Branding, Website Development, QA & Testing, Cloud & Deployment, AI Services, Maintenance & Support, Digital Marketing, and Consulting. `getServiceById()` provides an initial lookup seam for future detail routes or API adapters.
