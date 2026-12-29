 


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useCart } from "../../context/CartContext";
// import { useSearchParams, useNavigate } from "react-router-dom";
// import CartSidebar from "../../components/cartsidebar/cardSidebar";
// import { FiFilter, FiX, FiRefreshCw } from "react-icons/fi";
// import Footer from "../../components/foter/Footer";
// import RecentlyViewed from "../../components/recentlyviewed/RecentlyViewed";

// const Collection = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchParams, setSearchParams] = useSearchParams();
//   const navigate = useNavigate();

//   // ফিল্টারিং স্টেট
//   const [selectedColors, setSelectedColors] = useState(productData?.colors?.[0] || "Standard" );
//   const [selectedSizes, setSelectedSizes] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(
//     searchParams.get("category") || ""
//   );
//   const [selectedSubCategory, setSelectedSubCategory] = useState(
//     searchParams.get("subCategory") || ""
//   );
//   const [categories, setCategories] = useState([]);

//   // 💰 প্রাইস ফিল্টার স্টেট
//   const [maxPrice, setMaxPrice] = useState(10000);
//   const [priceRange, setPriceRange] = useState(10000);
//   const [sliderValue, setSliderValue] = useState(10000);
//   const [isDraggingPrice, setIsDraggingPrice] = useState(false);

//   // 📱 মোবাইল সাইডবার স্টেট
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   // Cart Context
//   const { addToCart } = useCart();

//   // 🛒 কুইক অ্যাড এর জন্য স্টেট
//   const [activeQuickAddId, setActiveQuickAddId] = useState(null);
//   const [selectedQuickSize, setSelectedQuickSize] = useState("");
//   const [selectedQuickColor, setSelectedQuickColor] = useState("");

//   // ১. URL থেকে ক্যাটাগরি ও সাব-ক্যাটাগরি আপডেট
//   useEffect(() => {
//     const categoryFromUrl = searchParams.get("category");
//     const subCategoryFromUrl = searchParams.get("subCategory");
//     setSelectedCategory(categoryFromUrl || "");
//     setSelectedSubCategory(subCategoryFromUrl || "");
//   }, [searchParams]);

//   // ২. ক্যাটাগরি লোড করা
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get(
//           `${import.meta.env.VITE_API_URL}/api/products/categories`
//         );
//         setCategories(Array.isArray(res.data?.data) ? res.data.data : []);
//       } catch (error) {
//         console.log("Error loading categories:", error);
//         setCategories([]);
//       }
//     };
//     fetchCategories();
//   }, []);

//   // ৩. প্রোডাক্ট ডাটা ফেচিং ও ফিল্টারিং
//   useEffect(() => {
//     const fetchProducts = async () => {
//       setLoading(true);
//       try {
//         const url = `${import.meta.env.VITE_API_URL}/api/products`;

//         const response = await axios.get(url, {
//           params: {
//             category: selectedCategory || undefined,
//             subCategory: selectedSubCategory || undefined,
//           },
//         });

//         let data = Array.isArray(response.data?.data) ? response.data.data : [];

//         // সর্বোচ্চ দাম নির্ধারণ
//         if (data.length > 0) {
//           const highestPrice = Math.max(...data.map((p) => p.price || 0));
//           if (highestPrice > 0 && maxPrice === 10000) {
//             setMaxPrice(highestPrice);
//             setPriceRange(highestPrice);
//             setSliderValue(highestPrice);
//           }
//         }

//         // কালার ফিল্টারিং
//         if (selectedColors.length > 0) {
//           data = data.filter((product) =>
//             product.colors?.some((color) => selectedColors.includes(color))
//           );
//         }

//         // সাইজ ফিল্টারিং
//         if (selectedSizes.length > 0) {
//           data = data.filter((product) =>
//             product.sizes?.some((size) => selectedSizes.includes(size))
//           );
//         }

//         // প্রাইস ফিল্টারিং
//         data = data.filter((product) => (product.price || 0) <= priceRange);

//         setProducts(data);
//       } catch (error) {
//         console.error("Error loading products:", error);
//         setProducts([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [selectedColors, selectedSizes, selectedCategory, selectedSubCategory, priceRange]);

//   const handleAddToCart = (product) => {
//     if (!selectedQuickSize || !selectedQuickColor) {
//       alert("Please select both Size and Color!");
//       return;
//     }
//     addToCart(product, selectedQuickSize, selectedQuickColor);
//     setActiveQuickAddId(null);
//   };

//   const handleCategoryChange = (value) => {
//     setSelectedCategory(value);
//     setSelectedSubCategory("");
//     if (value) {
//       setSearchParams({ category: value });
//     } else {
//       setSearchParams({});
//     }
//   };

//   const handleColorToggle = (color) => {
//     if (selectedColors.includes(color)) {
//       setSelectedColors(selectedColors.filter((c) => c !== color));
//     } else {
//       setSelectedColors([...selectedColors, color]);
//     }
//   };

//   const handleSizeToggle = (size) => {
//     if (selectedSizes.includes(size)) {
//       setSelectedSizes(selectedSizes.filter((s) => s !== size));
//     } else {
//       setSelectedSizes([...selectedSizes, size]);
//     }
//   };

//   const handlePriceDrag = (e) => {
//     setSliderValue(Number(e.target.value));
//   };

//   const commitPriceRange = () => {
//     setIsDraggingPrice(false);
//     setPriceRange(sliderValue);
//   };

//   // 🧹 সব ফিল্টার ক্লিয়ার করার ফাংশন
//   const handleClearAll = () => {
//     setSelectedColors([]);
//     setSelectedSizes([]);
//     setSelectedCategory("");
//     setSelectedSubCategory("");
//     setPriceRange(maxPrice);
//     setSliderValue(maxPrice);
//     setSearchParams({});
//   };

//   const filterColors = [
//     "Red",
//     "Maroon",
//     "Black",
//     "White",
//     "Emerald Green",
//     "Navy Blue",
//     "Pink",
//     "Mustard",
//   ];
//   const filterSizes = [
//     "S 36-38",
//     "M 40-42",
//     "L 44-46",
//     "XL 46-48"
  
//   ];

//   // কোনো ফিল্টার একটিভ আছে কিনা তা চেক করার কন্ডিশন
//   const hasActiveFilters =
//     selectedColors.length > 0 ||
//     selectedSizes.length > 0 ||
//     selectedCategory !== "" ||
//     selectedSubCategory !== "" ||
//     sliderValue < maxPrice;

//   return (
//     <div>
//       <div className="max-w-[1650px] mx-auto px-3 md:px-6 py-8 font-sans text-gray-900 bg-white select-none">
//         {/* হেডার */}
//         <div className="text-center border-b border-gray-100 pb-6 mb-8">
//           <h1 className="text-2xl md:text-3xl font-light tracking-[0.25em] uppercase text-gray-900">
//             {selectedSubCategory
//               ? `${selectedCategory} - ${selectedSubCategory}`
//               : selectedCategory || "Ready To Wear"}
//           </h1>
//           <p className="text-[11px] md:text-xs tracking-[0.2em] text-gray-400 uppercase mt-2">
//             FC Luxury Premium Pret Kaftan &amp; Suits
//           </p>
//         </div>

//         {/* 📱 মোবাইল ফিল্টার বাটন */}
//         <div className="lg:hidden w-full mb-5 flex gap-2">
//           <button
//             onClick={() => setIsSidebarOpen(true)}
//             className="flex-1 py-3 px-5 bg-black text-white rounded-lg flex items-center justify-between text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-[0.99] transition-all shadow-sm"
//           >
//             <span className="flex items-center gap-2">
//               <FiFilter size={14} /> Filter Products
//             </span>
//             {hasActiveFilters && (
//               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
//             )}
//           </button>

//           {/* মোবাইল ভিউতে ফিল্টার অ্যাক্টিভ থাকলে ক্লিয়ার বাটন */}
//           {hasActiveFilters && (
//             <button
//               onClick={handleClearAll}
//               className="py-3 px-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:bg-red-100 border border-red-200 transition-all"
//             >
//               <FiRefreshCw size={13} /> Clear
//             </button>
//           )}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-8 md:gap-10">
//           {/* 💻 ১. ডেক্সটপ ফিল্টার প্যানেল */}
//           <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-6 h-fit bg-white">
//             {loading && !products.length ? (
//               <FilterSkeleton />
//             ) : (
//               <FilterContent
//                 selectedColors={selectedColors}
//                 selectedSizes={selectedSizes}
//                 selectedCategory={selectedCategory}
//                 selectedSubCategory={selectedSubCategory}
//                 handleClearAll={handleClearAll}
//                 hasActiveFilters={hasActiveFilters}
//                 categories={categories}
//                 handleCategoryChange={handleCategoryChange}
//                 filterColors={filterColors}
//                 handleColorToggle={handleColorToggle}
//                 filterSizes={filterSizes}
//                 handleSizeToggle={handleSizeToggle}
//                 sliderValue={sliderValue}
//                 handlePriceDrag={handlePriceDrag}
//                 commitPriceRange={commitPriceRange}
//                 isDraggingPrice={isDraggingPrice}
//                 setIsDraggingPrice={setIsDraggingPrice}
//                 maxPrice={maxPrice}
//               />
//             )}
//           </div>

//           {/* 📱 ২. মোবাইল সাইডবার */}
//           <div
//             className={`fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 transition-opacity duration-300 lg:hidden ${
//               isSidebarOpen
//                 ? "opacity-100 pointer-events-auto"
//                 : "opacity-0 pointer-events-none"
//             }`}
//             onClick={() => setIsSidebarOpen(false)}
//           />

//           <div
//             className={`fixed top-0 right-0 h-full w-[85vw] sm:max-w-md bg-white z-50 shadow-2xl transition-transform duration-300 ease-in-out transform lg:hidden flex flex-col ${
//               isSidebarOpen ? "translate-x-0" : "translate-x-full"
//             }`}
//           >
//             <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
//               <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-2">
//                 <FiFilter size={14} /> Filter By
//               </h2>
//               <button
//                 onClick={() => setIsSidebarOpen(false)}
//                 className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-gray-600 hover:text-black hover:bg-neutral-200 transition-colors"
//               >
//                 <FiX size={16} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto p-5 space-y-7">
//               <FilterContent
//                 selectedColors={selectedColors}
//                 selectedSizes={selectedSizes}
//                 selectedCategory={selectedCategory}
//                 selectedSubCategory={selectedSubCategory}
//                 handleClearAll={handleClearAll}
//                 hasActiveFilters={hasActiveFilters}
//                 categories={categories}
//                 handleCategoryChange={handleCategoryChange}
//                 filterColors={filterColors}
//                 handleColorToggle={handleColorToggle}
//                 filterSizes={filterSizes}
//                 handleSizeToggle={handleSizeToggle}
//                 sliderValue={sliderValue}
//                 handlePriceDrag={handlePriceDrag}
//                 commitPriceRange={commitPriceRange}
//                 isDraggingPrice={isDraggingPrice}
//                 setIsDraggingPrice={setIsDraggingPrice}
//                 maxPrice={maxPrice}
//               />
//             </div>

//             <div className="p-5 border-t border-gray-100">
//               <button
//                 onClick={() => setIsSidebarOpen(false)}
//                 className="w-full py-3 bg-black text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
//               >
//                 Show {loading ? "..." : products.length} Results
//               </button>
//             </div>
//           </div>

//           {/* 🛍️ ৩. প্রোডাক্ট গ্রিড সেকশন */}
//           <div className="lg:col-span-3 xl:col-span-4">
//             {loading ? (
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
//                 {[...Array(6)].map((_, index) => (
//                   <ProductSkeleton key={index} />
//                 ))}
//               </div>
//             ) : products.length === 0 ? (
//               <div className="text-center py-20 border border-dashed border-gray-200 bg-gray-50 rounded-xl">
//                 <p className="text-xs tracking-widest text-gray-400 uppercase font-medium">
//                   No items match your selected filters.
//                 </p>
//                 <button
//                   onClick={handleClearAll}
//                   className="mt-4 text-xs font-bold text-black uppercase underline underline-offset-4 tracking-wider hover:text-neutral-600 transition-colors"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
//                 {products?.map((product) => {
//                   const isQuickAddOpen = activeQuickAddId === product._id;

//                   return (
//                     <div
//                       key={product._id}
//                       className="group flex flex-col bg-white relative"
//                     >
//                       <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden mb-3 border border-gray-100 rounded-md">
//                         <img
//                           src={
//                             !product?.mainImage
//                               ? "https://placehold.co/400x533/png?text=No+Image"
//                               : product.mainImage.startsWith("http")
//                               ? product.mainImage
//                               : product.mainImage.startsWith("/")
//                               ? `${import.meta.env.VITE_API_URL || "https://fc-server-side-1.onrender.com"}${product.mainImage}`
//                               : `${import.meta.env.VITE_API_URL || "https://fc-server-side-1.onrender.com"}/${product.mainImage}`
//                           }
//                           alt={product?.title || "Product Image"}
//                           onClick={() => navigate(`/product/${product._id}`)}
//                           onError={(e) => {
//                             e.currentTarget.onerror = null;
//                             e.currentTarget.src =
//                               "https://placehold.co/400x533/png?text=No+Image";
//                           }}
//                           className="w-full h-full object-cover object-top cursor-pointer transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
//                         />

//                         {product.inStock === false && (
//                           <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm z-10">
//                             Sold Out
//                           </span>
//                         )}

//                         {!isQuickAddOpen && (
//                           <button
//                             disabled={product?.inStock === false}
//                             onClick={() => {
//                               setActiveQuickAddId(product._id);
//                               setSelectedQuickSize(product?.sizes?.[0] || "");
//                               setSelectedQuickColor(product?.colors?.[0] || "");
//                             }}
//                             className={`absolute bottom-0 left-0 w-full text-[11px] tracking-[0.2em] uppercase py-3.5 font-bold transition-transform duration-300 ease-in-out ${
//                               product.inStock === false
//                                 ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                                 : "bg-black/90 text-white transform translate-y-full group-hover:translate-y-0 hover:bg-black"
//                             }`}
//                           >
//                             {product?.inStock === false
//                               ? "Sold Out"
//                               : "Quick Add"}
//                           </button>
//                         )}

//                         {isQuickAddOpen && (
//                           <div className="absolute inset-0 bg-white/95 backdrop-blur-sm p-4 flex flex-col justify-between z-10 animate-fadeIn">
//                             <div className="flex justify-end">
//                               <button
//                                 onClick={() => setActiveQuickAddId(null)}
//                                 className="text-gray-400 hover:text-black text-[10px] font-bold uppercase tracking-widest"
//                               >
//                                 ✕ Close
//                               </button>
//                             </div>

//                             <div className="space-y-4 my-auto">
//                               <div>
//                                 <p className="text-[10px] tracking-wider text-gray-500 uppercase mb-1.5 font-bold">
//                                   Size:
//                                 </p>
//                                 <div className="flex flex-wrap gap-1.5 justify-center">
//                                   {product.sizes?.map((size) => (
//                                     <button
//                                       key={size}
//                                       onClick={() => setSelectedQuickSize(size)}
//                                       className={`px-2.5 py-1 text-[10px] border rounded transition-all ${
//                                         selectedQuickSize === size
//                                           ? "border-black bg-black text-white font-bold"
//                                           : "border-gray-200 text-gray-600 hover:border-black"
//                                       }`}
//                                     >
//                                       {size}
//                                     </button>
//                                   ))}
//                                 </div>
//                               </div>

//                               <div>
//                                 <p className="text-[10px] tracking-wider text-gray-500 uppercase mb-1.5 font-bold">
//                                   Color:
//                                 </p>
//                                 <div className="flex flex-wrap gap-1.5 justify-center">
//                                   {product.colors?.map((color) => (
//                                     <button
//                                       key={color}
//                                       onClick={() => setSelectedQuickColor(color)}
//                                       className={`px-2.5 py-1 text-[10px] border rounded transition-all ${
//                                         selectedQuickColor === color
//                                           ? "border-black bg-black text-white font-bold"
//                                           : "border-gray-200 text-gray-600 hover:border-black"
//                                       }`}
//                                     >
//                                       {color}
//                                     </button>
//                                   ))}
//                                 </div>
//                               </div>
//                             </div>

//                             <button
//                               onClick={() => handleAddToCart(product)}
//                               className="w-full bg-black text-white text-[11px] tracking-widest uppercase py-3 font-bold rounded hover:bg-neutral-800 transition-colors"
//                             >
//                               Add to Cart
//                             </button>
//                           </div>
//                         )}
//                       </div>

//                       <div className="text-center px-1.5 py-1 space-y-1.5">
//                         <h1
//                           onClick={() => navigate(`/product/${product._id}`)}
//                           className="text-[15px] sm:text-[16px] font-medium text-gray-900 hover:text-[#b5832a] cursor-pointer tracking-wider uppercase line-clamp-2 min-h-[42px] transition-colors"
//                         >
//                           {product.title}
//                         </h1>

//                         {product.sku && (
//                           <p className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
//                             SKU: {product.sku}
//                           </p>
//                         )}

//                         <p className="text-[15px] sm:text-[16px] font-bold text-gray-900 tracking-wider">
//                           Tk. {product.price?.toLocaleString()}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </div>
//         <CartSidebar />
        
//       </div>
//       <RecentlyViewed></RecentlyViewed>
//       <Footer />
//     </div>
//   );
// };

// // =========================================================================
// // 🎯 ফিল্টার সেকশন
// // =========================================================================
// const FilterContent = ({
//   selectedColors,
//   selectedSizes,
//   selectedCategory,
//   selectedSubCategory,
//   handleClearAll,
//   hasActiveFilters,
//   categories,
//   handleCategoryChange,
//   filterColors,
//   handleColorToggle,
//   filterSizes,
//   handleSizeToggle,
//   sliderValue,
//   handlePriceDrag,
//   commitPriceRange,
//   isDraggingPrice,
//   setIsDraggingPrice,
//   maxPrice,
// }) => {
//   const percent = maxPrice > 0 ? Math.round((sliderValue / maxPrice) * 100) : 0;

//   return (
//     <div className="space-y-6 text-gray-900 bg-white rounded-xl">
//       {/* 📌 ফিল্টার হেডার এবং স্পষ্ট ক্লিয়ার বাটন */}
//       <div className="flex justify-between items-center border-b-2 border-gray-900 pb-3">
//         <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-2">
//           <FiFilter size={14} /> Filters
//         </h2>
//         {hasActiveFilters && (
//           <button
//             onClick={handleClearAll}
//             className="flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase tracking-wider bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-md transition-colors"
//           >
//             <FiRefreshCw size={11} /> Clear All
//           </button>
//         )}
//       </div>

//       {/* ১. ক্যাটাগরি ফিল্টার */}
//       <div>
//         <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
//           Collection
//         </h3>
//         <select
//           value={selectedCategory}
//           onChange={(e) => handleCategoryChange(e.target.value)}
//           className={`w-full p-3 text-xs bg-gray-50 border text-gray-900 rounded-lg outline-none uppercase tracking-wider cursor-pointer font-medium transition-all ${
//             selectedCategory
//               ? "border-black font-bold bg-neutral-100 shadow-sm"
//               : "border-gray-300 focus:border-black"
//           }`}
//         >
//           <option value="">All Collections</option>
//           {categories?.map((cat) => (
//             <option key={cat} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>

//         {selectedSubCategory && (
//           <div className="mt-2 flex items-center justify-between bg-neutral-100 border border-neutral-200 px-3 py-1.5 rounded-md">
//             <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">
//               Sub: {selectedSubCategory}
//             </span>
//           </div>
//         )}
//       </div>

//       {/* 💰 ২. প্রাইস ফিল্টার */}
//       <div className="border-t border-gray-200 pt-5">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
//             Max Price
//           </h3>
//           <span
//             className={`text-xs font-extrabold px-2.5 py-1 rounded-md border-2 shadow-sm transition-all ${
//               isDraggingPrice
//                 ? "border-[#b5832a] text-[#b5832a] bg-[#b5832a]/5 scale-105"
//                 : "border-black text-black bg-gray-50"
//             }`}
//           >
//             Tk. {sliderValue.toLocaleString()}
//           </span>
//         </div>

//         <input
//           type="range"
//           min="0"
//           max={maxPrice}
//           step="100"
//           value={sliderValue}
//           onChange={handlePriceDrag}
//           onMouseDown={() => setIsDraggingPrice(true)}
//           onTouchStart={() => setIsDraggingPrice(true)}
//           onMouseUp={commitPriceRange}
//           onTouchEnd={commitPriceRange}
//           onKeyUp={commitPriceRange}
//           style={{
//             background: `linear-gradient(to right, #000 0%, #000 ${percent}%, #e5e5e5 ${percent}%, #e5e5e5 100%)`,
//           }}
//           className="w-full accent-black cursor-pointer h-1.5 rounded-full appearance-none transition-all"
//         />

//         <div className="flex justify-between text-[11px] text-gray-500 font-bold mt-2">
//           <span>Tk. 0</span>
//           <span>Tk. {maxPrice.toLocaleString()}</span>
//         </div>

//         {isDraggingPrice && (
//           <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1.5">
//             Release to apply
//           </p>
//         )}
//       </div>

//       {/* ৩. কালার ফিল্টার */}
//       <div className="border-t border-gray-200 pt-5">
//         <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
//           Color {selectedColors.length > 0 && `(${selectedColors.length})`}
//         </h3>
//         <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
//           {filterColors.map((color) => {
//             const isChecked = selectedColors.includes(color);
//             return (
//               <label
//                 key={color}
//                 className={`flex items-center justify-between p-2 rounded-md cursor-pointer text-xs uppercase tracking-wider transition-all ${
//                   isChecked
//                     ? "bg-black text-white font-bold pl-3 shadow-sm"
//                     : "text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 <div className="flex items-center gap-2.5">
//                   <input
//                     type="checkbox"
//                     checked={isChecked}
//                     onChange={() => handleColorToggle(color)}
//                     className="accent-black w-4 h-4 cursor-pointer"
//                   />
//                   <span>{color}</span>
//                 </div>
//               </label>
//             );
//           })}
//         </div>
//       </div>

//       {/* ৪. সাইজ ফিল্টার */}
//       <div className="border-t border-gray-200 pt-5">
//         <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
//           Size {selectedSizes.length > 0 && `(${selectedSizes.length})`}
//         </h3>
//         <div className="grid grid-cols-3 gap-2">
//           {filterSizes?.map((size) => {
//             const isSelected = selectedSizes.includes(size);
//             return (
//               <button
//                 key={size}
//                 onClick={() => handleSizeToggle(size)}
//                 className={`py-2.5 text-[10px] font-bold border uppercase tracking-wider transition-all rounded-md ${
//                   isSelected
//                     ? "bg-black text-white border-black shadow-md"
//                     : "bg-white text-gray-700 border-gray-300 hover:border-black hover:bg-gray-50"
//                 }`}
//               >
//                 {size}
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// // =========================================================================
// // 🌟 স্কেলেটন লোডার্স
// // =========================================================================
// const ProductSkeleton = () => (
//   <div className="animate-pulse flex flex-col bg-white">
//     <div className="aspect-[3/4] bg-gray-200 rounded-md mb-3 w-full" />
//     <div className="h-3.5 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
//     <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto mb-2" />
//     <div className="h-3.5 bg-gray-200 rounded w-1/3 mx-auto" />
//   </div>
// );

// const FilterSkeleton = () => (
//   <div className="animate-pulse space-y-6">
//     <div className="h-4 bg-gray-200 rounded w-1/2" />
//     <div className="h-11 bg-gray-200 rounded-lg w-full" />
//     <div className="h-14 bg-gray-200 rounded-lg w-full" />
//     <div className="space-y-2">
//       <div className="h-3 bg-gray-200 rounded w-1/3" />
//       <div className="h-6 bg-gray-200 rounded-md w-full" />
//       <div className="h-6 bg-gray-200 rounded-md w-full" />
//     </div>
//   </div>
// );

// export default Collection;
























































import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../../context/CartContext";
import { useSearchParams, useNavigate } from "react-router-dom";
import CartSidebar from "../../components/cartsidebar/cardSidebar";
import { FiFilter, FiX, FiRefreshCw } from "react-icons/fi";
import Footer from "../../components/foter/Footer";
import RecentlyViewed from "../../components/recentlyviewed/RecentlyViewed";

const PRODUCTS_PER_PAGE = 20;
const MAX_VISIBLE_PAGES = 5;

const getProductTimestamp = ({ createdAt, _id }) => {
  const createdAtTimestamp = Date.parse(createdAt);
  if (Number.isFinite(createdAtTimestamp)) return createdAtTimestamp;

  const objectIdTimestamp = Number.parseInt(_id?.slice(0, 8), 16);
  return Number.isFinite(objectIdTimestamp) ? objectIdTimestamp * 1000 : 0;
};

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [totalProductCount, setTotalProductCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ filterKey: "", page: 1 });
  const [isCompactViewport, setIsCompactViewport] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // 🔹 ফিল্টারিং স্টেট
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState(
    searchParams.get("subCategory") || ""
  );
  const [categories, setCategories] = useState([]);

  // 💰 প্রাইস ফিল্টার স্টেট
  const [maxPrice, setMaxPrice] = useState(10000);
  const [priceRange, setPriceRange] = useState(10000);
  const [sliderValue, setSliderValue] = useState(10000);
  const [isDraggingPrice, setIsDraggingPrice] = useState(false);

  // 📱 মোবাইল সাইডবার স্টেট
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Cart Context
  const { addToCart } = useCart();

  // 🛒 কুইক অ্যাড এর জন্য স্টেট
  const [activeQuickAddId, setActiveQuickAddId] = useState(null);
  const [selectedQuickSize, setSelectedQuickSize] = useState("");
  const [selectedQuickColor, setSelectedQuickColor] = useState("");


  const paginationFilterKey = JSON.stringify([
    selectedColors,
    selectedSizes,
    selectedCategory,
    selectedSubCategory,
    priceRange,
    isCompactViewport,
  ]);
  const requestedPage =
    pagination.filterKey === paginationFilterKey ? pagination.page : 1;
  const totalPages = Math.ceil(totalProductCount / PRODUCTS_PER_PAGE);
  const currentPage = isCompactViewport
    ? Math.min(requestedPage, Math.max(totalPages, 1))
    : 1;
  const pageWindowStart = Math.max(
    1,
    Math.min(
      currentPage - Math.floor(MAX_VISIBLE_PAGES / 2),
      totalPages - MAX_VISIBLE_PAGES + 1
    )
  );
  const visiblePages = Array.from(
    { length: Math.min(MAX_VISIBLE_PAGES, totalPages) },
    (_, index) => pageWindowStart + index
  );
  const pageProducts = products;
  const goToPage = (page) => {
    setPagination({ filterKey: paginationFilterKey, page });
  };
  // ১. URL থেকে ক্যাটাগরি ও সাব-ক্যাটাগরি আপডেট
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    const subCategoryFromUrl = searchParams.get("subCategory");
    setSelectedCategory(categoryFromUrl || "");
    setSelectedSubCategory(subCategoryFromUrl || "");
  }, [searchParams]);


  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const handleViewportChange = (event) => {
      setIsCompactViewport(event.matches);
    };
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  // ২. ক্যাটাগরি লোড করা
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/products/categories`
        );
        setCategories(Array.isArray(res.data?.data) ? res.data.data : []);
      } catch (error) {
        console.log("Error loading categories:", error);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  // ৩. প্রোডাক্ট ডাটা ফেচিং ও ফিল্টারিং
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const response = await axios.get(url, {
          params: {
            category: selectedCategory || undefined,
            subCategory: selectedSubCategory || undefined,
            colors: selectedColors.length ? selectedColors.join(",") : undefined,
            sizes: selectedSizes.length ? selectedSizes.join(",") : undefined,
            maxPrice: priceRange < maxPrice ? priceRange : undefined,
            page: isCompactViewport ? currentPage : undefined,
            limit: isCompactViewport ? PRODUCTS_PER_PAGE : undefined,
          },
        });

        let data = Array.isArray(response.data?.data) ? response.data.data : [];
        const responseCount = Number(response.data?.totalCount);
        setTotalProductCount(
          Number.isInteger(responseCount) ? responseCount : data.length
        );

        const highestPrice = Number(response.data?.maxPrice);
        if (highestPrice > 0 && maxPrice === 10000) {
          setMaxPrice(highestPrice);
          setPriceRange(highestPrice);
          setSliderValue(highestPrice);
        }

        if (selectedColors.length > 0) {
          data = data.filter((product) =>
            product.colors?.some((color) => selectedColors.includes(color))
          );
        }
        if (selectedSizes.length > 0) {
          data = data.filter((product) =>
            product.sizes?.some((size) => selectedSizes.includes(size))
          );
        }
        data = data.filter((product) => (product.price || 0) <= priceRange);
        data.sort(
          (productA, productB) =>
            getProductTimestamp(productB) - getProductTimestamp(productA)
        );
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
        setProducts([]);
        setTotalProductCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    selectedColors,
    selectedSizes,
    selectedCategory,
    selectedSubCategory,
    priceRange,
    maxPrice,
    currentPage,
    isCompactViewport,
  ]);

  // 🛒 আপডেট করা handleAddToCart ফাংশন (যা কখনো অনাকাঙ্ক্ষিত Alert দিবে না)
  const handleAddToCart = (product) => {
    const sizeToAdd = selectedQuickSize || product?.sizes?.[0] || "Standard";
    const colorToAdd = selectedQuickColor || product?.colors?.[0] || "Standard";

    addToCart(product, sizeToAdd, colorToAdd);
    setActiveQuickAddId(null);
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setSelectedSubCategory("");
    if (value) {
      setSearchParams({ category: value });
    } else {
      setSearchParams({});
    }
  };

  const handleColorToggle = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter((c) => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleSizeToggle = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handlePriceDrag = (e) => {
    setSliderValue(Number(e.target.value));
  };

  const commitPriceRange = () => {
    setIsDraggingPrice(false);
    setPriceRange(sliderValue);
  };

  // 🧹 সব ফিল্টার ক্লিয়ার করার ফাংশন
  const handleClearAll = () => {
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedCategory("");
    setSelectedSubCategory("");
    setPriceRange(maxPrice);
    setSliderValue(maxPrice);
    setSearchParams({});
  };

  const filterColors = [
    "Red",
    "Maroon",
    "Black",
    "White",
    "Emerald Green",
    "Navy Blue",
    "Pink",
    "Mustard",
  ];

  const filterSizes = [
    "S 36-38",
    "M 40-42",
    "L 44-46",
    "XL 46-48"
  ];

  const hasActiveFilters =
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    selectedCategory !== "" ||
    selectedSubCategory !== "" ||
    sliderValue < maxPrice;

  return (
    <div>
      <div className="max-w-[1650px] mx-auto px-3 md:px-6 py-8 font-sans text-gray-900 bg-white select-none">
        {/* হেডার */}
        <div className="text-center border-b border-gray-100 pb-6 mb-8">
          <h1 className="text-2xl md:text-3xl font-light tracking-[0.25em] uppercase text-gray-900">
            {selectedSubCategory
              ? `${selectedCategory} - ${selectedSubCategory}`
              : selectedCategory || "Ready To Wear"}
          </h1>
          <p className="text-[11px] md:text-xs tracking-[0.2em] text-gray-400 uppercase mt-2">
            FC Luxury Premium Pret Kaftan &amp; Suits
          </p>
        </div>

        {/* 📱 মোবাইল ফিল্টার বাটন */}
        <div className="lg:hidden w-full mb-5 flex gap-2">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex-1 py-3 px-5 bg-black text-white rounded-lg flex items-center justify-between text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-[0.99] transition-all shadow-sm"
          >
            <span className="flex items-center gap-2">
              <FiFilter size={14} /> Filter Products
            </span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            )}
          </button>

          {hasActiveFilters && (
            <button
              onClick={handleClearAll}
              className="py-3 px-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:bg-red-100 border border-red-200 transition-all"
            >
              <FiRefreshCw size={13} /> Clear
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-8 md:gap-10">
          {/* 💻 ১. ডেক্সটপ ফিল্টার প্যানেল */}
          <div className="hidden lg:block lg:col-span-1 lg:sticky lg:top-6 h-fit bg-white">
            {loading && !products.length ? (
              <FilterSkeleton />
            ) : (
              <FilterContent
                selectedColors={selectedColors}
                selectedSizes={selectedSizes}
                selectedCategory={selectedCategory}
                selectedSubCategory={selectedSubCategory}
                handleClearAll={handleClearAll}
                hasActiveFilters={hasActiveFilters}
                categories={categories}
                handleCategoryChange={handleCategoryChange}
                filterColors={filterColors}
                handleColorToggle={handleColorToggle}
                filterSizes={filterSizes}
                handleSizeToggle={handleSizeToggle}
                sliderValue={sliderValue}
                handlePriceDrag={handlePriceDrag}
                commitPriceRange={commitPriceRange}
                isDraggingPrice={isDraggingPrice}
                setIsDraggingPrice={setIsDraggingPrice}
                maxPrice={maxPrice}
              />
            )}
          </div>

          {/* 📱 ২. মোবাইল সাইডবার */}
          <div
            className={`fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 transition-opacity duration-300 lg:hidden ${
              isSidebarOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsSidebarOpen(false)}
          />

          <div
            className={`fixed top-0 right-0 h-full w-[85vw] sm:max-w-md bg-white z-50 shadow-2xl transition-transform duration-300 ease-in-out transform lg:hidden flex flex-col ${
              isSidebarOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-2">
                <FiFilter size={14} /> Filter By
              </h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-gray-600 hover:text-black hover:bg-neutral-200 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-7">
              <FilterContent
                selectedColors={selectedColors}
                selectedSizes={selectedSizes}
                selectedCategory={selectedCategory}
                selectedSubCategory={selectedSubCategory}
                handleClearAll={handleClearAll}
                hasActiveFilters={hasActiveFilters}
                categories={categories}
                handleCategoryChange={handleCategoryChange}
                filterColors={filterColors}
                handleColorToggle={handleColorToggle}
                filterSizes={filterSizes}
                handleSizeToggle={handleSizeToggle}
                sliderValue={sliderValue}
                handlePriceDrag={handlePriceDrag}
                commitPriceRange={commitPriceRange}
                isDraggingPrice={isDraggingPrice}
                setIsDraggingPrice={setIsDraggingPrice}
                maxPrice={maxPrice}
              />
            </div>

            <div className="p-5 border-t border-gray-100">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="w-full py-3 bg-black text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
              >
                Show {loading ? "..." : products.length} Results
              </button>
            </div>
          </div>

          {/* 🛍️ ৩. প্রোডাক্ট গ্রিড সেকশন */}
          <div className="lg:col-span-3 xl:col-span-4">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
                {[...Array(6)].map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-gray-200 bg-gray-50 rounded-xl">
                <p className="text-xs tracking-widest text-gray-400 uppercase font-medium">
                  No items match your selected filters.
                </p>
                <button
                  onClick={handleClearAll}
                  className="mt-4 text-xs font-bold text-black uppercase underline underline-offset-4 tracking-wider hover:text-neutral-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
                {pageProducts.map((product) => {
                  const isQuickAddOpen = activeQuickAddId === product._id;

                  return (
                    <div
                      key={product._id}
                      className="group flex flex-col bg-white relative"
                    >
                      <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden mb-3 border border-gray-100 rounded-md">
                        <img
                          src={
                            !product?.mainImage
                              ? "https://placehold.co/400x533/png?text=No+Image"
                              : product.mainImage.startsWith("http")
                              ? product.mainImage
                              : product.mainImage.startsWith("/")
                              ? `${import.meta.env.VITE_API_URL || ""}${product.mainImage}`
                              : `${import.meta.env.VITE_API_URL || ""}/${product.mainImage}`
                          }
                          alt={product?.title || "Product Image"}
                          onClick={() => navigate(`/product/${product._id}`)}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "https://placehold.co/400x533/png?text=No+Image";
                          }}
                          className="w-full h-full object-cover object-top cursor-pointer transform group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />

                        {product.inStock === false && (
                          <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm z-10">
                            Sold Out
                          </span>
                        )}

                        {!isQuickAddOpen && (
                          <button
                            disabled={product?.inStock === false}
                            onClick={() => {
                              setActiveQuickAddId(product._id);
                              setSelectedQuickSize(product?.sizes?.[0] || "Standard");
                              setSelectedQuickColor(product?.colors?.[0] || "Standard");
                            }}
                            className={`absolute bottom-0 left-0 w-full text-[11px] tracking-[0.2em] uppercase py-3.5 font-bold transition-transform duration-300 ease-in-out ${
                              product.inStock === false
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-black/90 text-white transform translate-y-full group-hover:translate-y-0 hover:bg-black"
                            }`}
                          >
                            {product?.inStock === false
                              ? "Sold Out"
                              : "Quick Add"}
                          </button>
                        )}

                        {isQuickAddOpen && (
                          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm p-4 flex flex-col justify-between z-10 animate-fadeIn">
                            <div className="flex justify-end">
                              <button
                                onClick={() => setActiveQuickAddId(null)}
                                className="text-gray-400 hover:text-black text-[10px] font-bold uppercase tracking-widest"
                              >
                                ✕ Close
                              </button>
                            </div>

                            <div className="space-y-4 my-auto">
                              {/* সাইজ সেকশন থাকলে দেখাবে */}
                              {product?.sizes && product.sizes.length > 0 && (
                                <div>
                                  <p className="text-[10px] tracking-wider text-gray-500 uppercase mb-1.5 font-bold">
                                    Size:
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 justify-center">
                                    {product.sizes.map((size) => (
                                      <button
                                        key={size}
                                        onClick={() => setSelectedQuickSize(size)}
                                        className={`px-2.5 py-1 text-[10px] border rounded transition-all ${
                                          selectedQuickSize === size
                                            ? "border-black bg-black text-white font-bold"
                                            : "border-gray-200 text-gray-600 hover:border-black"
                                        }`}
                                      >
                                        {size}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* কালার সেকশন থাকলে দেখাবে */}
                              {product?.colors && product.colors.length > 0 && (
                                <div>
                                  <p className="text-[10px] tracking-wider text-gray-500 uppercase mb-1.5 font-bold">
                                    Color:
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 justify-center">
                                    {product.colors.map((color) => (
                                      <button
                                        key={color}
                                        onClick={() => setSelectedQuickColor(color)}
                                        className={`px-2.5 py-1 text-[10px] border rounded transition-all ${
                                          selectedQuickColor === color
                                            ? "border-black bg-black text-white font-bold"
                                            : "border-gray-200 text-gray-600 hover:border-black"
                                        }`}
                                      >
                                        {color}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            <button
                              onClick={() => handleAddToCart(product)}
                              className="w-full bg-black text-white text-[11px] tracking-widest uppercase py-3 font-bold rounded hover:bg-neutral-800 transition-colors"
                            >
                              Add to Cart
                            </button>
                          </div>
                        )}
                      </div>
{/* 
                      <div className="text-center px-1.5 py-1 space-y-1.5">
                        <h1
                          onClick={() => navigate(`/product/${product._id}`)}
                          className="text-[15px] sm:text-[16px] font-medium text-gray-900 hover:text-[#b5832a] cursor-pointer tracking-wider uppercase line-clamp-2 min-h-[42px] transition-colors"
                        >
                          {product.title}
                        </h1>

                        {product.sku && (
                          <p className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
                            SKU: {product.sku}
                          </p>
                        )}

                        <p className="text-[15px] sm:text-[16px] font-bold text-gray-900 tracking-wider">
                          Tk. {product.price?.toLocaleString()}
                        </p>
                      </div> */}
 <div className="text-center px-1.5 py-1 space-y-1.5">
  {/* লাইন ১: Title */}
  <h1
    onClick={() => navigate(`/product/${product._id}`)}
    className="text-[15px] sm:text-[16px] font-medium text-gray-900 hover:text-[#b5832a] cursor-pointer tracking-wider uppercase line-clamp-2 min-h-[42px] transition-colors"
  >
    {product.title}
  </h1>

  {/* লাইন ২: SKU */}
  {product.sku && (
    <p className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
      SKU: {product.sku}
    </p>
  )}

  {/* লাইন ৩: Price Section (এক লাইনে পাশে পাশে) */}
  <div className="flex flex-row items-center justify-center gap-2">
    {/* অরিজিনাল প্রাইস (ডিসকাউন্ট থাকলে লাল রঙে কাটা দাগ সহ শো করবে) */}
    {Number(product.originalPrice) > Number(product.price) && (
      <p className="text-[13px] sm:text-[14px] text-red-500 font-medium line-through decoration-red-500 leading-tight">
        Tk. {Number(product.originalPrice).toLocaleString()}
      </p>
    )}

    {/* বর্তমান বিক্রয় মূল্য (সবসময় কালো রঙে থাকবে) */}
    <p className="text-[16px] sm:text-[18px] font-bold text-black tracking-wider leading-tight">
      Tk. {Number(product.price || 0).toLocaleString()}
    </p>
  </div>
</div>
                    </div>
                  );
                })}
              </div>
            )}
            {isCompactViewport && !loading && totalProductCount > 0 && (
              <div className="mt-10 flex flex-col items-center gap-4">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Showing {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}-
                  {Math.min(currentPage * PRODUCTS_PER_PAGE, totalProductCount)} of {" "}
                  {totalProductCount} products
                </p>
                <nav
                  aria-label="Product pagination"
                  className="flex flex-wrap items-center justify-center gap-2"
                >
                  {currentPage > 1 && (
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage - 1)}
                      className="rounded border border-black bg-black px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-neutral-800"
                    >
                      Previous
                    </button>
                  )}
                  {visiblePages.map((page) => (
                    <button key={page} type="button" onClick={() => goToPage(page)} aria-current={currentPage === page ? "page" : undefined} className={`min-w-10 rounded border px-3 py-2 text-sm font-semibold ${
                        currentPage === page
                          ? "border-black bg-black text-white"
                          : "border-black text-black hover:bg-neutral-100"
                      }`}>
                      {page}
                    </button>
                  ))}
                  {currentPage < totalPages && (
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage + 1)}
                      className="rounded border border-black bg-black px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-neutral-800"
                    >
                      Next
                    </button>
                  )}
                </nav>
              </div>
            )}
          </div>
        </div>
        <CartSidebar />
      </div>
      <RecentlyViewed />
      <Footer />
    </div>
  );
};

// =========================================================================
// 🎯 ফিল্টার সেকশন কম্পোনেন্ট
// =========================================================================
const FilterContent = ({
  selectedColors,
  selectedSizes,
  selectedCategory,
  selectedSubCategory,
  handleClearAll,
  hasActiveFilters,
  categories,
  handleCategoryChange,
  filterColors,
  handleColorToggle,
  filterSizes,
  handleSizeToggle,
  sliderValue,
  handlePriceDrag,
  commitPriceRange,
  isDraggingPrice,
  maxPrice,
}) => {
  const percent = maxPrice > 0 ? Math.round((sliderValue / maxPrice) * 100) : 0;

  return (
    <div className="space-y-6 text-gray-900 bg-white rounded-xl">
      <div className="flex justify-between items-center border-b-2 border-gray-900 pb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-2">
          <FiFilter size={14} /> Filters
        </h2>
        {hasActiveFilters && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase tracking-wider bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-md transition-colors"
          >
            <FiRefreshCw size={11} /> Clear All
          </button>
        )}
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
          Collection
        </h3>
        <select
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className={`w-full p-3 text-xs bg-gray-50 border text-gray-900 rounded-lg outline-none uppercase tracking-wider cursor-pointer font-medium transition-all ${
            selectedCategory
              ? "border-black font-bold bg-neutral-100 shadow-sm"
              : "border-gray-300 focus:border-black"
          }`}
        >
          <option value="">All Collections</option>
          {categories?.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {selectedSubCategory && (
          <div className="mt-2 flex items-center justify-between bg-neutral-100 border border-neutral-200 px-3 py-1.5 rounded-md">
            <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">
              Sub: {selectedSubCategory}
            </span>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 pt-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
            Max Price
          </h3>
          <span
            className={`text-xs font-extrabold px-2.5 py-1 rounded-md border-2 shadow-sm transition-all ${
              isDraggingPrice
                ? "border-[#b5832a] text-[#b5832a] bg-[#b5832a]/5 scale-105"
                : "border-black text-black bg-gray-50"
            }`}
          >
            Tk. {sliderValue.toLocaleString()}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max={maxPrice}
          step="100"
          value={sliderValue}
          onChange={handlePriceDrag}
          onMouseDown={() => setIsDraggingPrice(true)}
          onTouchStart={() => setIsDraggingPrice(true)}
          onMouseUp={commitPriceRange}
          onTouchEnd={commitPriceRange}
          onKeyUp={commitPriceRange}
          style={{
            background: `linear-gradient(to right, #000 0%, #000 ${percent}%, #e5e5e5 ${percent}%, #e5e5e5 100%)`,
          }}
          className="w-full accent-black cursor-pointer h-1.5 rounded-full appearance-none transition-all"
        />

        <div className="flex justify-between text-[11px] text-gray-500 font-bold mt-2">
          <span>Tk. 0</span>
          <span>Tk. {maxPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
          Color {selectedColors.length > 0 && `(${selectedColors.length})`}
        </h3>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {filterColors.map((color) => {
            const isChecked = selectedColors.includes(color);
            return (
              <label
                key={color}
                className={`flex items-center justify-between p-2 rounded-md cursor-pointer text-xs uppercase tracking-wider transition-all ${
                  isChecked
                    ? "bg-black text-white font-bold pl-3 shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleColorToggle(color)}
                    className="accent-black w-4 h-4 cursor-pointer"
                  />
                  <span>{color}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-2.5">
          Size {selectedSizes.length > 0 && `(${selectedSizes.length})`}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {filterSizes?.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`py-2.5 px-1 text-[10px] font-bold border uppercase tracking-wider transition-all rounded-md ${
                  isSelected
                    ? "bg-black text-white border-black shadow-md"
                    : "bg-white text-gray-700 border-gray-300 hover:border-black hover:bg-gray-50"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 🌟 স্কেলেটন লোডার্স
// =========================================================================
const ProductSkeleton = () => (
  <div className="animate-pulse flex flex-col bg-white">
    <div className="aspect-[3/4] bg-gray-200 rounded-md mb-3 w-full" />
    <div className="h-3.5 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
    <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto mb-2" />
    <div className="h-3.5 bg-gray-200 rounded w-1/3 mx-auto" />
  </div>
);

const FilterSkeleton = () => (
  <div className="animate-pulse space-y-6">
    <div className="h-4 bg-gray-200 rounded w-1/2" />
    <div className="h-11 bg-gray-200 rounded-lg w-full" />
    <div className="h-14 bg-gray-200 rounded-lg w-full" />
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="h-6 bg-gray-200 rounded-md w-full" />
      <div className="h-6 bg-gray-200 rounded-md w-full" />
    </div>
  </div>
);

export default Collection;