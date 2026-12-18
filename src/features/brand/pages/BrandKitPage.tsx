import { BrandKitPreview } from '@/brand';
import { PageMeta } from '@/shared/components/seo/PageMeta';

/** Internal brand system showcase for design QA / portfolio */
export default function BrandKitPage() {
  return (
    <>
      <PageMeta
        title="Brand kit"
        description="Sparquill logos, colours and product marks."
      />
      <BrandKitPreview />
    </>
  );
}
