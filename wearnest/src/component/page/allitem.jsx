import React, { useState, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { FaMale, FaFemale, FaChild, FaUser } from "react-icons/fa";
import { IoIosHeart, IoIosHeartEmpty } from "react-icons/io";
import arg from "../../assets/arg.jpg";

import {
  getWishlistItems,
  toggleWishlistItem,
  setLastAddedId,
} from "../../utils/wishlistStorage";
import { toggleCartItem } from "../../utils/cartStorage";

// Product data with Bangla and English names for better search
const allProducts = [
  { id: 'arg-1', slug: 'football-jersey', title: 'Argentina 2026 World Cup Home Jersey - Fan Edition', titleBn: 'আর্জেন্টিনা ২০২৬ ওয়ার্ল্ড কাপ জার্সি', price: '৳690', image: arg, category: 'mens', tags: ['football', 'jersey', 'sports', 'ফুটবল', 'জার্সি', 'স্পোর্টস'] },
  { id: 'arg-2', slug: 'argentina-jersey', title: 'Argentina 2026 World Cup Home Jersey - Fan Edition', titleBn: 'আর্জেন্টিনা ২০২৬ ওয়ার্ল্ড কাপ জার্সি', price: '৳690', image: arg, category: 'mens', tags: ['football', 'jersey', 'argentina', 'ফুটবল', 'জার্সি'] },
  { id: 'arg-3', slug: 'brazil-jersey', title: 'Brazil 2026 World Cup Home Jersey - Fan Edition', titleBn: 'ব্রাজিল ২০২৬ ওয়ার্ল্ড কাপ জার্সি', price: '৳690', image: arg, category: 'mens', tags: ['football', 'jersey', 'brazil', 'ফুটবল', 'জার্সি', 'ব্রাজিল'] },
  { id: 'arg-4', slug: 'germany-jersey', title: 'Germany 2026 World Cup Home Jersey - Fan Edition', titleBn: 'জার্মানি ২০২৬ ওয়ার্ল্ড কাপ জার্সি', price: '৳690', image: arg, category: 'mens', tags: ['football', 'jersey', 'germany', 'ফুটবল', 'জার্সি', 'জার্মানি'] },
  { id: 'tshirt-1', slug: 'polo-t-shirt', title: 'Classic Polo T-Shirt for Men', titleBn: 'ক্লাসিক পোলো টি-শার্ট', price: '৳450', image: arg, category: 'mens', tags: ['polo', 't-shirt', 'tshirt', 'পোলো', 'টি-শার্ট', 'শার্ট'] },
  { id: 'tshirt-2', slug: 'casual-t-shirt', title: 'Casual Cotton T-Shirt', titleBn: 'ক্যাজুয়াল কটন টি-শার্ট', price: '৳350', image: arg, category: 'mens', tags: ['cotton', 't-shirt', 'casual', 'কটন', 'টি-শার্ট', 'ক্যাজুয়াল'] },
  { id: 'hoodie-1', slug: 'men-hoodie', title: 'Premium Hoodie for Men', titleBn: 'পুরুষদের প্রিমিয়াম হুডি', price: '৳1200', image: arg, category: 'mens', tags: ['hoodie', 'premium', 'winter', 'হুডি', 'প্রিমিয়াম', 'শীত'] },
  { id: 'hoodie-2', slug: 'zipper-hoodie', title: 'Full Zipper Hoodie Jacket', titleBn: 'ফুল জিপার হুডি জ্যাকেট', price: '৳1500', image: arg, category: 'mens', tags: ['hoodie', 'zipper', 'jacket', 'হুডি', 'জিপার', 'জ্যাকেট'] },
  { id: 'women-1', slug: 'women-sports-trouser', title: 'Women Sports Trouser', titleBn: 'মহিলাদের স্পোর্টস ট্রাউজার', price: '৳650', image: arg, category: 'womens', tags: ['women', 'sports', 'trouser', 'মহিলা', 'স্পোর্টস', 'ট্রাউজার'] },
  { id: 'women-2', slug: 'women-shorts', title: 'Women Casual Shorts', titleBn: 'মহিলাদের ক্যাজুয়াল শর্টস', price: '৳450', image: arg, category: 'womens', tags: ['women', 'shorts', 'casual', 'মহিলা', 'শর্টস'] },
  { id: 'kids-1', slug: 'kids-sports-trouser', title: 'Kids Sports Trouser', titleBn: 'বাচ্চাদের স্পোর্টস ট্রাউজার', price: '৳450', image: arg, category: 'kids', tags: ['kids', 'sports', 'trouser', 'বাচ্চা', 'স্পোর্টস', 'ট্রাউজার'] },
  { id: 'kids-2', slug: 'kids-shorts', title: 'Kids Casual Shorts', titleBn: 'বাচ্চাদের ক্যাজুয়াল শর্টস', price: '৳350', image: arg, category: 'kids', tags: ['kids', 'shorts', 'বাচ্চা', 'শর্টস'] },
  { id: 'sports-1', slug: 'sports-trouser', title: 'Men Sports Trouser', titleBn: 'পুরুষদের স্পোর্টস ট্রাউজার', price: '৳750', image: arg, category: 'sports', tags: ['sports', 'trouser', 'pant', 'স্পোর্টস', 'ট্রাউজার', 'প্যান্ট'] },
  { id: 'sports-2', slug: 'panjabi', title: 'Premium Panjabi for Men', titleBn: 'পুরুষদের প্রিমিয়াম পাঞ্জাবি', price: '৳1500', image: arg, category: 'sports', tags: ['panjabi', 'premium', 'পাঞ্জাবি', 'প্রিমিয়াম', 'ঈদ'] },
  { id: 'mask-1', slug: 'face-mask', title: 'Cotton Face Mask - Pack of 5', titleBn: 'কটন ফেস মাস্ক - ৫ পিস', price: '৳250', image: arg, category: 'face-mask', tags: ['mask', 'face mask', 'cotton', 'মাস্ক', 'ফেস মাস্ক'] },
  { id: 'acc-1', slug: 'cap', title: 'Premium Baseball Cap', titleBn: 'প্রিমিয়াম বেসবল ক্যাপ', price: '৳350', image: arg, category: 'face-mask', tags: ['cap', 'baseball', 'accessories', 'ক্যাপ', 'বেসবল'] },
  { id: 'acc-2', slug: 'belt', title: 'Leather Belt for Men', titleBn: 'পুরুষদের লেদার বেল্ট', price: '৳450', image: arg, category: 'face-mask', tags: ['belt', 'leather', 'বেল্ট', 'লেদার'] },
  { id: 'acc-3', slug: 'sunglass', title: 'Trendy Sunglasses', titleBn: 'ট্রেন্ডি সানগ্লাস', price: '৳550', image: arg, category: 'face-mask', tags: ['sunglass', 'sunglasses', 'সানগ্লাস', 'চশমা'] },
  { id: 'acc-4', slug: 'watch', title: 'Sports Digital Watch', titleBn: 'স্পোর্টস ডিজিটাল ওয়াচ', price: '৳850', image: arg, category: 'face-mask', tags: ['watch', 'sports', 'digital', 'ঘড়ি', 'ওয়াচ'] },
  { id: 'pajama-1', slug: 'cotton-pajama', title: 'Cotton Sleep Pajama', titleBn: 'কটন স্লিপ পাজামা', price: '৳550', image: arg, category: 'face-mask', tags: ['pajama', 'sleep', 'cotton', 'পাজামা', 'স্লিপ'] },
  { id: 'jeans-1', slug: 'men-jeans', title: 'Slim Fit Blue Jeans', titleBn: 'স্লিম ফিট ব্লু জিন্স', price: '৳950', image: arg, category: 'face-mask', tags: ['jeans', 'slim', 'fit', 'pant', 'জিন্স', 'প্যান্ট'] },
  { id: 'under-1', slug: 'men-underwear', title: 'Cotton Underwear Pack of 3', titleBn: 'কটন আন্ডারওয়্যার - ৩ পিস', price: '৳350', image: arg, category: 'face-mask', tags: ['underwear', 'cotton', 'আন্ডারওয়্যার'] },
  { id: 'teens-1', slug: 'teens-trouser', title: 'Teens Sports Trouser', titleBn: 'কিশোরদের স্পোর্টস ট্রাউজার', price: '৳500', image: arg, category: 'teens', tags: ['teens', 'sports', 'trouser', 'কিশোর', 'স্পোর্টস'] },
  { id: 'teens-2', slug: 'teens-shorts', title: 'Teens Casual Shorts', titleBn: 'কিশোরদের ক্যাজুয়াল শর্টস', price: '৳350', image: arg, category: 'teens', tags: ['teens', 'shorts', 'কিশোর', 'শর্টস'] },
  { id: 'gen-1', slug: 'formal-shirt', title: 'White Formal Shirt', titleBn: 'সাদা ফরমাল শার্ট', price: '৳650', image: arg, category: 'mens', tags: ['formal', 'shirt', 'white', 'ফরমাল', 'শার্ট'] },
  { id: 'gen-2', slug: 'tie', title: 'Professional Silk Tie', titleBn: 'প্রফেশনাল সিল্ক টাই', price: '৳250', image: arg, category: 'mens', tags: ['tie', 'silk', 'টাই', 'সিল্ক'] },
  { id: 'gen-3', slug: 'socks', title: 'Cotton Socks Pack of 6', titleBn: 'কটন সক্স - ৬ পিস', price: '৳200', image: arg, category: 'mens', tags: ['socks', 'cotton', 'সক্স', 'মোজা'] },
  { id: 'gen-4', slug: 'winter-jacket', title: 'Winter Puffer Jacket', titleBn: 'শীতের পাফার জ্যাকেট', price: '৳1800', image: arg, category: 'mens', tags: ['winter', 'jacket', 'puffer', 'শীত', 'জ্যাকেট'] },
];

const AllItem = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [likedIds, setLikedIds] = useState(() => getWishlistItems().map((item) => item.id));
  const [searchQuery, setSearchQuery] = useState("");

  // Get category from URL
  const categoryFilter = searchParams.get("category") || "";
  const subcategoryFilter = searchParams.get("subcategory") || "";
  const offerFilter = searchParams.get("offer") || "";

  // Filter products based on search (Bangla + English), category, and subcategory
  const filteredProducts = useMemo(() => {
    let results = allProducts;

    // Apply search filter (works in both Bangla and English)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      results = results.filter((p) => {
        const searchableText = [
          p.title.toLowerCase(),
          p.titleBn.toLowerCase(),
          ...p.tags.map(t => t.toLowerCase()),
          p.category.toLowerCase(),
          p.slug.toLowerCase(),
        ].join(" ");
        return searchableText.includes(query);
      });
    }

    // Apply category filter
    if (categoryFilter) {
      results = results.filter((p) => p.category === categoryFilter);
    }

    // Apply subcategory filter
    if (subcategoryFilter) {
      const subSlug = subcategoryFilter.toLowerCase().replace(/-/g, " ");
      results = results.filter((p) => 
        p.tags.some(t => t.toLowerCase().includes(subSlug))
      );
    }

    return results;
  }, [searchQuery, categoryFilter, subcategoryFilter, offerFilter]);

  const handleWishlistToggle = (product) => {
    toggleWishlistItem({ id: product.id, title: product.title, image: product.image, price: product.price });
    setLastAddedId(product.id);
    setLikedIds(getWishlistItems().map((item) => item.id));
  };

  const handleCartToggle = (product) => {
    toggleCartItem({ id: product.id, title: product.title, image: product.image, price: product.price });
  };

  return (
    <section className="max-w-[1400px] mx-auto py-6">
      <div className="flex gap-6 items-start">
        {/* Left Sidebar */}
        <div className="w-[250px] rounded-lg p-5 ml-[-131px] sticky top-[80px] mt-[-45px] max-h-[calc(100vh-80px)] overflow-y-auto">
          <h2 className="text-xl font-bold mb-5 text-red-600">Special Offers</h2>

          <div className="space-y-4 text-gray-700">
            <Link to="/allitem?offer=mega-deal" className="block hover:text-blue-600 transition-colors">⚡ Mega Deal</Link>
            <Link to="/allitem?offer=new-arrival" className="block hover:text-blue-600 transition-colors">⚡ New Arrival</Link>
            <Link to="/allitem?offer=top-selling" className="block hover:text-blue-600 transition-colors">⚡ Top Selling</Link>
            <Link to="/allitem?offer=free-delivery" className="block hover:text-blue-600 transition-colors">⚡ Free Delivery</Link>
            <Link to="/allitem?offer=merchandise" className="block hover:text-blue-600 transition-colors">⚡ Merchandise</Link>
          </div>

          <div className="border-t my-6"></div>

          <h2 className="text-lg font-semibold mb-4">Categories</h2>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=mens" className="text-[#00aeef] hover:text-blue-600 transition-colors">Mens</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">1260</span>
            </div>

            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=mens&subcategory=polo-t-shirt" className="hover:text-blue-600 transition-colors">Polo T-Shirt</Link>
                <span className="bg-gray-100 px-2 rounded-full">144</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=mens&subcategory=hoodie" className="hover:text-blue-600 transition-colors">Hoodie</Link>
                <span className="bg-gray-100 px-2 rounded-full">30</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=womens" className="text-[#00aeef] hover:text-blue-600 transition-colors">Womens</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">100</span>
            </div>
            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=womens&subcategory=sports-trouser" className="hover:text-blue-600 transition-colors">Sports Trouser</Link>
                <span className="bg-gray-100 px-2 rounded-full">22</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=womens&subcategory=shorts" className="hover:text-blue-600 transition-colors">Shorts</Link>
                <span className="bg-gray-100 px-2 rounded-full">37</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=womens&subcategory=underwear" className="hover:text-blue-600 transition-colors">Underwear54</Link>
                <span className="bg-gray-100 px-2 rounded-full">54</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=teens" className="text-[#00aeef] hover:text-blue-600 transition-colors">Teens</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">100</span>
            </div>
            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=teens&subcategory=sports-trouser" className="hover:text-blue-600 transition-colors">Sports Trouser</Link>
                <span className="bg-gray-100 px-2 rounded-full">22</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=teens&subcategory=shorts" className="hover:text-blue-600 transition-colors">Shorts</Link>
                <span className="bg-gray-100 px-2 rounded-full">37</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=teens&subcategory=underwear" className="hover:text-blue-600 transition-colors">Underwear54</Link>
                <span className="bg-gray-100 px-2 rounded-full">54</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=kids" className="text-[#00aeef] hover:text-blue-600 transition-colors">Kids</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">100</span>
            </div>
            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=kids&subcategory=sports-trouser" className="hover:text-blue-600 transition-colors">Sports Trouser</Link>
                <span className="bg-gray-100 px-2 rounded-full">22</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=kids&subcategory=shorts" className="hover:text-blue-600 transition-colors">Shorts</Link>
                <span className="bg-gray-100 px-2 rounded-full">37</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=sports" className="text-[#00aeef] hover:text-blue-600 transition-colors">Sports</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">100</span>
            </div>
            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=sports&subcategory=sports-trouser" className="hover:text-blue-600 transition-colors">Sports Trouser</Link>
                <span className="bg-gray-100 px-2 rounded-full">22</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=sports&subcategory=panjabi" className="hover:text-blue-600 transition-colors">Panjabi</Link>
                <span className="bg-gray-100 px-2 rounded-full">143</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-center">
              <Link to="/allitem?category=face-mask" className="text-[#00aeef] hover:text-blue-600 transition-colors">Face Mask</Link>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">100</span>
            </div>
            <div className="pl-5 space-y-2 text-gray-600">
              <div className="flex justify-between">
                <Link to="/allitem?category=face-mask&subcategory=underwear" className="hover:text-blue-600 transition-colors">Underwear54</Link>
                <span className="bg-gray-100 px-2 rounded-full">54</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=face-mask&subcategory=jeans" className="hover:text-blue-600 transition-colors">Jeans</Link>
                <span className="bg-gray-100 px-2 rounded-full">20</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=face-mask&subcategory=pajama" className="hover:text-blue-600 transition-colors">Pajama</Link>
                <span className="bg-gray-100 px-2 rounded-full">5</span>
              </div>
              <div className="flex justify-between">
                <Link to="/allitem?category=face-mask&subcategory=accessories" className="hover:text-blue-600 transition-colors">Accesorries</Link>
                <span className="bg-gray-100 px-2 rounded-full">36</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[1px] bg-gray-300"></div>

        <div className="flex-1 rounded-lg mr-[-160px] mt-[-54px]">
          <div className="relative mb-8">
            <FiSearch size={22} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search a product... (যে প্রোডাক্ট খুঁজবেন লিখুন)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[58px] rounded-xl border border-gray-300 pl-14 pr-5 text-[17px] outline-none focus:border-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
              >
                ✕
              </button>
            )}
          </div>

          <h2 className="text-2xl font-bold mb-4">
            Product Section
            {searchQuery && (
              <span className="text-base font-normal text-gray-500 ml-3">
                "{searchQuery}" এর জন্য {filteredProducts.length} টি প্রোডাক্ট পাওয়া গেছে
              </span>
            )}
          </h2>

          <div className="flex flex-wrap gap-4 mb-10">
            <button className="flex items-center gap-2 px-6 h-[50px] rounded-full border border-blue-200 bg-blue-50 text-blue-600 font-medium hover:bg-blue-100 duration-300">
              <FaMale className="text-[16px]" />
              <span>Men</span>
            </button>
            <button className="flex items-center gap-2 px-6 h-[50px] rounded-full border border-pink-200 bg-pink-50 text-pink-600 font-medium hover:bg-pink-100 duration-300">
              <FaFemale className="text-[16px]" />
              <span>Women</span>
            </button>
            <button className="flex items-center gap-2 px-6 h-[50px] rounded-full border border-green-200 bg-green-50 text-green-600 font-medium hover:bg-green-100 duration-300">
              <FaChild className="text-[16px]" />
              <span>Kids</span>
            </button>
            <button className="flex items-center gap-2 px-6 h-[50px] rounded-full border border-purple-200 bg-purple-50 text-purple-600 font-medium hover:bg-purple-100 duration-300">
              <FaUser className="text-[15px]" />
              <span>Teens</span>
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <FiSearch size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-400">
                "{searchQuery}" এর জন্য কোন প্রোডাক্ট পাওয়া যায়নি। অন্য কিওয়ার্ড দিয়ে সার্চ করুন।
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/chackout/${p.slug}`)}
                role="button"
                className="w-[300px] bg-white border border-gray-200 rounded-xl p-4 shadow-sm cursor-pointer transition-shadow duration-200 hover:shadow-lg"
              >
                {/* image */}
                <div className="relative mb-4">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-auto object-cover rounded-lg"
                  />

                  {/* top-right heart */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWishlistToggle(p);
                    }}
                    className="absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur text-rose-600 hover:bg-white transition-all"
                    aria-label="Add to wishlist"
                  >
                    {likedIds.includes(p.id) ? (
                      <IoIosHeart size={20} className="text-rose-500" />
                    ) : (
                      <IoIosHeartEmpty size={20} className="text-rose-500" />
                    )}
                  </button>
                </div>

                {/* title */}
                <div className="mb-4">
                  <h3 className="text-gray-800 text-lg leading-tight mb-2">{p.title}</h3>

                  {/* price + cart */}
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-2xl font-bold text-gray-900">{p.price}</p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCartToggle(p);
                      }}
                      className="bg-gray-900 p-3 rounded-full text-white cursor-pointer hover:bg-gray-700 transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AllItem;

