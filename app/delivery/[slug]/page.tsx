import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { LandingView } from '@/components/landing-view';
import { getLandingBySlug, listLandings } from '@/lib/landing-store';
import { getLandingMetadata } from '@/lib/seo';
import { isPublicLanding, isRetiredLandingSlug } from '@/lib/landing-policy';

export const dynamic = 'force-dynamic';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const landing = await getLandingBySlug((await params).slug, true);
  if (!landing || !isPublicLanding(landing))
    return {
      title: '페이지를 찾을 수 없습니다',
      robots: { index: false, follow: false },
    };
  return getLandingMetadata(landing);
}
export default async function DeliveryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const landing = await getLandingBySlug((await params).slug, true);
  if (!landing || isRetiredLandingSlug(landing.slug)) notFound();
  if (landing.status === 'ARCHIVED') {
    if (landing.redirectTo) permanentRedirect(landing.redirectTo);
    notFound();
  }
  if (!isPublicLanding(landing)) notFound();
  const all = await listLandings({ publishedOnly: true });
  // Related guides stay inside the same top-level region (e.g. Daegu pages
  // link to other Daegu pages) and list the same district first. Only when a
  // region has no neighbours do we fall back to the same service elsewhere.
  const family = (regionId: string) => regionId.split('-')[0];
  const others = all.filter((item) => item.id !== landing.id);
  const sameFamily = others
    .filter((item) => family(item.regionId) === family(landing.regionId))
    .sort(
      (x, y) =>
        Number(y.regionId === landing.regionId) -
        Number(x.regionId === landing.regionId),
    );
  const related = (
    sameFamily.length
      ? sameFamily
      : others.filter((item) => item.serviceId === landing.serviceId)
  ).slice(0, 6);
  return <LandingView landing={landing} related={related} />;
}
