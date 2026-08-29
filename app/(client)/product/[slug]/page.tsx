import { Suspense } from "react";
import ProductPageSkeleton from "@/components/skeleton/ProductPageSkeleton";
import {
  getProductBySlug,
  getRelatedProducts,
  getBrand,
} from "@/sanity/queries";
import { notFound } from "next/navigation";
import ProductContent from "../../../../components/product/ProductContent";
import { Product } from "@/sanity.types";
import { Metadata } from "next";
import {
  generateProductMetadata,
  generateProductSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  console.log("PRoduct je:" , product)

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you're looking for could not be found.",
    };
  }

  // Fetch brand data if needed
  const brand = await getBrand(slug);
  const productWithBrand = { ...product, brand };

  return generateProductMetadata(productWithBrand);
}

const ProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  return (
    <div>
      <Suspense fallback={<ProductPageSkeleton />}>
        <ProductPageContent slug={slug} />
      </Suspense>
    </div>
  );
};

const ProductPageContent = async ({ slug }: { slug: string }) => {
  const product = await getProductBySlug(slug);

  if (!product) {
    return notFound();
  }

  // Fetch related data on the server side
  const categoryIds =
  //@ts-ignore
    product?.categories?.map(
      (cat: { _ref: string; _type: string; _key: string }) => cat._ref
    ) || [];
  const [relatedProducts, brand] = await Promise.all([
    //@ts-ignore
    getRelatedProducts(categoryIds, product?.slug?.current || "", 4),
    //@ts-ignore
    getBrand(product?.slug?.current as string),
  ]);

  // Convert null values to undefined for TypeScript compatibility
  const productWithReviews = {
    ...product,
    //@ts-ignore
    averageRating: product.averageRating ?? undefined,
    //@ts-ignore
    totalReviews: product.totalReviews ?? undefined,
  };

  const productWithBrand = { ...productWithReviews, brand };

  // Generate structured data
  const productSchema = generateProductSchema(productWithBrand);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Shop", url: "/shop" },
    //@ts-ignore
    { name: productWithReviews.name || "Product", url: `/product/${slug}` },
  ]);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

    
    
      <ProductContent
      //@ts-ignore
        product={productWithReviews}
        relatedProducts={(relatedProducts || []) as unknown as Product[]}
        //@ts-ignore
        brand={brand}
      />
    
    </>
  );
};

export default ProductPage;