
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Video,
  Package,
  MapPin,
  Globe,
  X,
  Plus,
  Trash2,
  Eye,
  Send,
  Loader2,
  ShoppingBag,
  ChevronDown,
  Tag,
  AlertCircle,
} from "lucide-react";

type MediaItem = {
  id: string;
  file: File;
  preview: string;
  type: "image" | "video";
};

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  availability: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    availability: "available",
  },
  {
    id: 2,
    name: "Luxury Wristwatch",
    price: 32000,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    availability: "available",
  },
  {
    id: 3,
    name: "Nike Running Sneakers",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
    availability: "available",
  },
  {
    id: 4,
    name: "Leather Handbag",
    price: 28000,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300",
    availability: "available",
  },
];

const MAX_MEDIA = 10;
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function CreatePostPage() {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [showProducts, setShowProducts] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [visibility, setVisibility] = useState("public");
  const [allowComments, setAllowComments] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    return () => {
      media.forEach((item) => URL.revokeObjectURL(item.preview));
    };
    // Preview URLs are released when this page unmounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addMedia = (
    e: ChangeEvent<HTMLInputElement>,
    type: "image" | "video"
  ) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    setError("");
    setSuccess("");

    const remaining = MAX_MEDIA - media.length;

    if (remaining <= 0) {
      setError(`You can upload a maximum of ${MAX_MEDIA} files.`);
      e.target.value = "";
      return;
    }

    const acceptedFiles = files.slice(0, remaining);
    const newItems: MediaItem[] = [];

    for (const file of acceptedFiles) {
      if (type === "image" && !file.type.startsWith("image/")) {
        setError(`${file.name} is not a valid image.`);
        continue;
      }

      if (type === "video" && !file.type.startsWith("video/")) {
        setError(`${file.name} is not a valid video.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} exceeds the 20MB file limit.`);
        continue;
      }

      newItems.push({
        id: `${Date.now()}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
        type,
      });
    }

    setMedia((prev) => [...prev, ...newItems]);
    e.target.value = "";
  };

  const removeMedia = (id: string) => {
    setMedia((prev) => {
      const item = prev.find((mediaItem) => mediaItem.id === id);

      if (item) URL.revokeObjectURL(item.preview);

      return prev.filter((mediaItem) => mediaItem.id !== id);
    });
  };

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setShowProducts(false);
    setProductSearch("");
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(productSearch.toLowerCase())
  );

  const formatPrice = (price: number) =>
    `₦${price.toLocaleString("en-NG")}`;

  const handlePublish = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!caption.trim() && media.length === 0 && !selectedProduct) {
      setError("Add a caption, media or product before publishing.");
      return;
    }

    if (caption.length > 2000) {
      setError("Your caption cannot exceed 2,000 characters.");
      return;
    }

    setLoading(true);

    try {
      /*
        Backend integration:
        1. Upload media files to your storage provider.
        2. Get the uploaded media URLs.
        3. Call your createPost Server Action.
        4. Save post, media and optional product relationship in MySQL.
      */

      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess("Post preview created. Connect your Server Action to publish.");

    } catch {
      setError("Unable to publish your post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const profile = {
    name: "David Michael",
    username: "david_michael",
    avatar: "https://i.pravatar.cc/100?img=12",
    store: "David Electronics",
  };

  return (
    <div className="mx-auto max-w-6xl pb-10">

      {/* HEADER */}
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/"
          className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Create post
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Share something with the Sellora community.
          </p>
        </div>
      </div>

      <form onSubmit={handlePublish}>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* MAIN EDITOR */}
          <div className="space-y-5 lg:col-span-8">

            {/* POST COMPOSER */}
            <section className="rounded-2xl border border-gray-200 bg-white">

              <div className="border-b border-gray-100 p-5">
                <div className="flex items-center gap-3">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-gray-900">
                      {profile.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      @{profile.username}
                    </p>
                  </div>

                  <div className="relative">
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value)}
                      className="appearance-none rounded-lg border border-gray-200 bg-gray-50 py-2 pl-3 pr-8 text-xs font-semibold text-gray-600 outline-none focus:border-orange-400"
                    >
                      <option value="public">Public</option>
                      <option value="followers">Followers</option>
                    </select>
                    <ChevronDown
                      size={13}
                      className="pointer-events-none absolute right-2.5 top-2.5 text-gray-500"
                    />
                  </div>
                </div>
              </div>

              {/* CAPTION */}
              <div className="p-5">
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="What would you like to share today?"
                  rows={6}
                  maxLength={2000}
                  className="w-full resize-none border-0 bg-transparent text-sm leading-relaxed text-gray-800 outline-none placeholder:text-gray-400"
                />

                <div className="flex justify-end">
                  <span className={`text-[11px] ${
                    caption.length >= 1900
                      ? "text-orange-600"
                      : "text-gray-400"
                  }`}>
                    {caption.length}/2000
                  </span>
                </div>
              </div>

              {/* MEDIA PREVIEW */}
              {media.length > 0 && (
                <div className="border-t border-gray-100 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-gray-800">
                      Attached media ({media.length}/{MAX_MEDIA})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        media.forEach((item) =>
                          URL.revokeObjectURL(item.preview)
                        );
                        setMedia([]);
                      }}
                      className="text-xs font-semibold text-red-500 hover:text-red-600"
                    >
                      Remove all
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {media.map((item) => (
                      <div
                        key={item.id}
                        className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100"
                      >
                        {item.type === "image" ? (
                          <img
                            src={item.preview}
                            alt="Post upload preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <video
                            src={item.preview}
                            controls
                            className="h-full w-full object-cover"
                          />
                        )}

                        <button
                          type="button"
                          onClick={() => removeMedia(item.id)}
                          className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white opacity-100 transition hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100"
                          title="Remove media"
                        >
                          <X size={14} />
                        </button>

                        {item.type === "video" && (
                          <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-[9px] font-semibold text-white">
                            VIDEO
                          </span>
                        )}
                      </div>
                    ))}

                    {media.length < MAX_MEDIA && (
                      <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 text-gray-400 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-500"
                      >
                        <Plus size={25} />
                        <span className="mt-2 text-xs font-semibold">
                          Add more
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ATTACHMENTS */}
              <div className="border-t border-gray-100 p-4">
                <div className="flex flex-wrap items-center gap-2">

                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    disabled={media.length >= MAX_MEDIA}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold text-green-600 transition hover:bg-green-50 disabled:opacity-40"
                  >
                    <ImagePlus size={18} />
                    Photo
                  </button>

                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    disabled={media.length >= MAX_MEDIA}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 disabled:opacity-40"
                  >
                    <Video size={18} />
                    Video
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowProducts(true)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold text-orange-600 transition hover:bg-orange-50"
                  >
                    <ShoppingBag size={18} />
                    Product
                  </button>

                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(e) => addMedia(e, "image")}
                  />

                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    multiple
                    hidden
                    onChange={(e) => addMedia(e, "video")}
                  />
                </div>
              </div>
            </section>

            {/* ATTACHED PRODUCT */}
            {selectedProduct && (
              <section className="rounded-2xl border border-orange-200 bg-orange-50/40 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package size={17} className="text-orange-600" />
                    <h3 className="text-sm font-bold text-gray-900">
                      Attached product
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-white hover:text-red-500"
                    title="Remove product"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-3">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-16 w-16 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-bold text-gray-900">
                      {selectedProduct.name}
                    </h4>
                    <p className="mt-1 font-bold text-orange-600">
                      {formatPrice(selectedProduct.price)}
                    </p>
                    <p className="mt-1 text-[10px] text-green-600">
                      {selectedProduct.availability}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* LOCATION */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-orange-500" />
                <h3 className="text-sm font-bold text-gray-900">
                  Add location
                </h3>
              </div>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where are you posting from?"
                maxLength={150}
                className="mt-4 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
              />
            </section>

            {/* POST OPTIONS */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="mb-4 text-sm font-bold text-gray-900">
                Post settings
              </h3>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Allow comments
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Let other users comment on this post.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={allowComments}
                  onClick={() => setAllowComments(!allowComments)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    allowComments ? "bg-orange-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${
                      allowComments ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </label>
            </section>

            {/* FEEDBACK */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {success && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                {success}
              </div>
            )}

            {/* ACTIONS */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Link
                href="/"
                className="flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Discard post
              </Link>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-xs font-semibold text-gray-700 hover:bg-gray-50 sm:flex-none"
                >
                  <Eye size={16} />
                  Preview
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60 sm:flex-none"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Publish post
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">

            {/* POST SUMMARY */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="text-sm font-bold text-gray-900">
                Post summary
              </h3>

              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Media files</span>
                  <span className="font-semibold text-gray-800">
                    {media.length}/{MAX_MEDIA}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Attached product</span>
                  <span className="font-semibold text-gray-800">
                    {selectedProduct ? "Yes" : "No"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Visibility</span>
                  <span className="font-semibold capitalize text-gray-800">
                    {visibility}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Comments</span>
                  <span className="font-semibold text-gray-800">
                    {allowComments ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>

            {/* TIPS */}
            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
              <div className="flex items-center gap-2">
                <Tag size={18} className="text-orange-600" />
                <h3 className="text-sm font-bold text-gray-900">
                  Tips for a great post
                </h3>
              </div>

              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-gray-600">
                <li>• Use clear, high-quality product images.</li>
                <li>• Write descriptions that explain what you are sharing.</li>
                <li>• Attach a product when promoting an existing listing.</li>
                <li>• Include accurate prices and availability in your product listing.</li>
                <li>• Respond promptly to buyer enquiries.</li>
              </ul>
            </div>

            {/* STORE INFO */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <ShoppingBag size={19} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">
                    Posting as
                  </p>
                  <h3 className="text-sm font-bold text-gray-900">
                    {profile.store}
                  </h3>
                </div>
              </div>

              <Link
                href="/store"
                className="mt-4 block text-xs font-semibold text-orange-600 hover:text-orange-700"
              >
                Manage your store →
              </Link>
            </div>
          </aside>
        </div>
      </form>

      {/* PRODUCT SELECTOR MODAL */}
      {showProducts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h3 className="font-bold text-gray-900">
                  Attach a product
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Select a product from your store.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowProducts(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-4">
              <input
                type="search"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search your products..."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
              />
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
              {filteredProducts.map((product) => {
                const selected = selectedProduct?.id === product.id;

                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => selectProduct(product)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      selected
                        ? "border-orange-400 bg-orange-50"
                        : "border-gray-100 hover:border-orange-200 hover:bg-gray-50"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-14 w-14 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold text-gray-800">
                        {product.name}
                      </h4>
                      <p className="mt-1 text-xs font-bold text-orange-600">
                        {formatPrice(product.price)}
                      </p>
                      <p className="mt-1 text-[10px] text-green-600">
                        {product.availability}
                      </p>
                    </div>

                    {selected && (
                      <span className="text-xs font-bold text-orange-600">
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}

              {filteredProducts.length === 0 && (
                <div className="py-10 text-center">
                  <Package
                    size={30}
                    className="mx-auto text-gray-300"
                  />
                  <p className="mt-3 text-sm font-semibold text-gray-700">
                    No products found
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Try another search.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 p-4">
              <button
                type="button"
                onClick={() => setShowProducts(false)}
                className="w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POST PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-gray-100 p-4">
              <h3 className="font-bold text-gray-900">
                Post preview
              </h3>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-3">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    {profile.name}
                  </h4>
                  <p className="mt-1 text-[10px] text-gray-500">
                    @{profile.username} · {visibility}
                  </p>
                </div>
              </div>

              {caption && (
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
                  {caption}
                </p>
              )}

              {location && (
                <p className="mt-3 flex items-center gap-1 text-xs text-gray-500">
                  <MapPin size={13} />
                  {location}
                </p>
              )}

              {media.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {media.map((item) =>
                    item.type === "image" ? (
                      <img
                        key={item.id}
                        src={item.preview}
                        alt="Post preview"
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                    ) : (
                      <video
                        key={item.id}
                        src={item.preview}
                        controls
                        className="aspect-square w-full rounded-lg object-cover"
                      />
                    )
                  )}
                </div>
              )}

              {selectedProduct && (
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-200 p-3">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      {selectedProduct.name}
                    </p>
                    <p className="mt-1 text-sm font-bold text-orange-600">
                      {formatPrice(selectedProduct.price)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 p-4">
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Back to editing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
