import { AssetPreview, previewMetadata, previewSeo, readAsset, type PreviewProps } from "../../preview";
import { ClosePreview, PreviewDialog } from "../../preview-dialog";

export const generateMetadata = previewMetadata;

export default async function GalleryPreview(props: PreviewProps) {
  const asset = await readAsset(props);
  return (
    <PreviewDialog title={previewSeo(asset).title}>
      <AssetPreview asset={asset} close={<ClosePreview />} />
    </PreviewDialog>
  );
}
