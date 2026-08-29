import React from 'react'
import Container from '@/components/frontend/Container';
import Title from '@/components/frontend/Title';
import ProductCard from '@/components/product/ProductCard';
import { getAllBlogs } from '@/sanity/queries'
import { getDealProducts,getCategories  } from '@/sanity/queries'
import { Flame, ShoppingBag } from 'lucide-react';
import { Product, DEAL_PRODUCTSResult } from "@/sanity.types";
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

async function DealPage() {
  const [products] = await Promise.all([getDealProducts(), getCategories()]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50">
      {/* Products Section */}
      <Container className="py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
            <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
            <Title className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-0">
              Hot Deals Collection
            </Title>
            <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
          </div>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Discover amazing deals on premium products. Limited quantities
            available at these special prices.
          </p>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {products.map((product: DEAL_PRODUCTSResult[0]) => (
              <div
                key={product?._id}
                className="transform hover:scale-105 transition-transform duration-300"
              >
                <ProductCard product={product as unknown as Product} />
              </div>
            ))}
          </div>
        ) : (
          <Card className="p-8 sm:p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  No Deals Available Right Now
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Check back soon for amazing deals and discounts!
                </p>
                <Button>
                  <Link href="/shop">Browse All Products</Link>
                </Button>
              </div>
            </div>
          </Card>
        )}
      </Container>
    </div>
  )
}

export default DealPage
