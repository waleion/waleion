import { brandAssets } from "@/data/brand";
import { absoluteUrl } from "@/constants/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { AssetPreview, previewMetadata, previewSeo, readAsset, type PreviewProps } from "../preview";

export const dynamicParams = false;
export const generateMetadata = previewMetadata;

export function generateStaticParams() {
  return brandAssets.map(({ slug }) => ({ slug }));
}

export default async function AssetPage(props: PreviewProps) {
  const asset = await readAsset(props);
  const seo = previewSeo(asset);
  const schema = webPageJsonLd(seo);
  if (asset.kind === "logo" || asset.kind === "application") {
    schema.primaryImageOfPage = {
      "@type": "ImageObject",
      name: asset.title,
      description: asset.description,
      contentUrl: absoluteUrl(asset.src),
      width: asset.kind === "logo" ? asset.format.width : 1200,
      height: asset.kind === "logo" ? asset.format.height : 800,
    };
  }
  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Brand assets", path: "/brand" }, { name: asset.title, path: seo.path }])} />
      <AssetPreview asset={asset} />
    </>
  );
}
