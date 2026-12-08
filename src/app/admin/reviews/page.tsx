
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Star,
  Eye,
  Trash2,
  Flag,
  CheckCircle2,
  MessageSquare,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  X,
  Store,
  User,
  CalendarDays,
  Filter,
  AlertTriangle,
  ThumbsUp,
  Download,
} from "lucide-react";

type ReviewStatus = "Published" | "Reported" | "Hidden";

type Review = {
  id: number;
  buyer: string;
  buyerEmail: string;
  product: string;
  store: string;
  seller: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  status: ReviewStatus;
  helpful: number;
  reportReason?: string;
  adminNote?: string;
};

const initialReviews: Review[] = [
  {
    id: 1,
    buyer: "Amara Okafor",
    buyerEmail: "amara@example.com",
    product: "Women's Ankara Gown",
    store: "Grace Fashion House",
    seller: "Grace Eze",
    rating: 5,
    title: "Beautiful quality and perfect fit",
    comment:
      "I really love this dress. The material is excellent and the fitting is exactly what I wanted. Delivery was also fast. I will definitely buy again.",
    date: "2026-12-05",
    status: "Published",
    helpful: 18,
  },
  {
    id: 2,
    buyer: "Chinedu Nwosu",
    buyerEmail: "chinedu@example.com",
    product: "Samsung Galaxy A55",
    store: "DP Electronics",
    seller: "David Peter",
    rating: 4,
    title: "Good phone, great seller",
    comment:
      "The phone arrived in good condition and works perfectly. The seller was helpful throughout the purchase.",
    date: "2026-12-04",
    status: "Published",
    helpful: 12,
  },
  {
    id: 3,
    buyer: "Ngozi Umeh",
    buyerEmail: "ngozi@example.com",
    product: "Ladies Corporate Shoes",
    store: "Mary Collections",
    seller: "Mary Okoro",
    rating: 1,
    title: "Very disappointing experience",
    comment:
      "The product I received was different from the pictures. I contacted the seller but have not received a satisfactory response.",
    date: "2026-12-03",
    status: "Reported",
    helpful: 2,
    reportReason: "Seller claims this review contains false information.",
  },
  {
    id: 4,
    buyer: "Emeka Obi",
    buyerEmail: "emeka@example.com",
    product: "Skin Care Package",
    store: "Blessing Beauty Store",
    seller: "Blessing Chukwu",
    rating: 5,
    title: "Excellent products",
    comment:
      "Everything was properly packaged. The seller communicated well and the products were exactly as described.",
    date: "2026-12-02",
    status: "Published",
    helpful: 25,
  },
  {
    id: 5,
    buyer: "Ifeoma Daniel",
    buyerEmail: "ifeoma@example.com",
    product: "Modern Living Room Rug",
    store: "Esther Home Essentials",
    seller: "Esther Nnamdi",
    rating: 3,
    title: "Average experience",
    comment:
      "The rug is okay, but the colour is slightly different from what I expected. The delivery took longer than expected.",
    date: "2026-11-30",
    status: "Published",
    helpful: 5,
  },
  {
    id: 6,
    buyer: "Kelechi Ibe",
    buyerEmail: "kelechi@example.com",
    product: "Bluetooth Headphones",
    store: "Uche Gadgets",
    seller: "Uche Opara",
    rating: 2,
    title: "Not satisfied",
    comment:
      "The battery does not last as long as advertised. I expected better quality for the price.",
    date: "2026-11-28",
    status: "Hidden",
    helpful: 1,
    adminNote: "Hidden pending moderation review.",
  },
  {
    id: 7,
    buyer: "Adaeze Michael",
    buyerEmail: "adaeze@example.com",
    product: "Designer Handbag",
    store: "Grace Fashion House",
    seller: "Grace Eze",
    rating: 5,
    title: "Worth every naira",
    comment:
      "Very beautiful bag. The finishing is neat and the seller was friendly. Highly recommended.",
    date: "2026-11-26",
    status: "Published",
    helpful: 14,
  },
  {
    id: 8,
    buyer: "Obinna Eze",
    buyerEmail: "obinna@example.com",
    product: "Smart Watch",
    store: "DP Electronics",
    seller: "David Peter",
    rating: 1,
    title: "Fake product",
    comment:
      "This is not what was advertised. I believe the product description was misleading.",
    date: "2026-11-24",
    status: "Reported",
    helpful: 0,
    reportReason: "Review flagged for abusive language.",
  },
];

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    review: Review;
    action: "hide" | "publish";
  } | null>(null);
  const [notice, setNotice] = useState("");

  const itemsPerPage = 6;

  const publishedReviews = reviews.filter(
    (review) => review.status === "Published"
  );

  const reportedReviews = reviews.filter(
    (review) => review.status === "Reported"
  );

  const averageRating =
    publishedReviews.length > 0
      ? publishedReviews.reduce((sum, review) => sum + review.rating, 0) /
        publishedReviews.length
      : 0;

  const filteredReviews = useMemo(() => {
    const query = search.toLowerCase().trim();

    return reviews.filter((review) => {
      const matchesSearch =
        !query ||
        review.buyer.toLowerCase().includes(query) ||
        review.product.toLowerCase().includes(query) ||
        review.store.toLowerCase().includes(query) ||
        review.seller.toLowerCase().includes(query) ||
        review.title.toLowerCase().includes(query) ||
        review.comment.toLowerCase().includes(query);

      const matchesRating =
        ratingFilter === "all" ||
        review.rating === Number(ratingFilter);

      const matchesStatus =
        statusFilter === "all" || review.status === statusFilter;

      return matchesSearch && matchesRating && matchesStatus;
    });
  }, [reviews, search, ratingFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReviews.length / itemsPerPage)
  );

  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: publishedReviews.filter((review) => review.rating === rating)
      .length,
  }));

  const updateStatus = (
    reviewId: number,
    status: ReviewStatus
  ) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === reviewId
          ? { ...review, status }
          : review
      )
    );

    setSelectedReview((previous) =>
      previous?.id === reviewId
        ? { ...previous, status }
        : previous
    );

    setConfirmAction(null);
    setNotice(`Review successfully marked as ${status.toLowerCase()}.`);
  };

  const exportCSV = () => {
    const headers = [
      "Review ID",
      "Buyer",
      "Product",
      "Store",
      "Seller",
      "Rating",
      "Title",
      "Comment",
      "Status",
      "Date",
    ];

    const rows = filteredReviews.map((review) => [
      review.id,
      review.buyer,
      review.product,
      review.store,
      review.seller,
      review.rating,
      review.title,
      review.comment,
      review.status,
      review.date,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sellora-reviews.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Reviews & Ratings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor customer feedback and moderate reported reviews.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {notice}
          <button onClick={() => setNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Reviews"
          value={reviews.length.toString()}
          description="All submitted reviews"
          icon={<MessageSquare size={21} />}
          color="blue"
        />

        <StatCard
          title="Average Rating"
          value={`${averageRating.toFixed(1)} / 5`}
          description="Published reviews only"
          icon={<Star size={21} />}
          color="orange"
        />

        <StatCard
          title="Published Reviews"
          value={publishedReviews.length.toString()}
          description="Visible to marketplace users"
          icon={<CheckCircle2 size={21} />}
          color="green"
        />

        <StatCard
          title="Reported Reviews"
          value={reportedReviews.length.toString()}
          description="Awaiting moderation"
          icon={<Flag size={21} />}
          color="red"
        />
      </div>

      {/* Rating overview */}
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">
            Overall Rating
          </h2>

          <div className="mt-5 flex items-center gap-4">
            <div>
              <p className="text-4xl font-bold text-gray-900">
                {averageRating.toFixed(1)}
              </p>
              <div className="mt-2">
                <StarRating rating={Math.round(averageRating)} />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Based on {publishedReviews.length} published reviews
              </p>
            </div>

            <div className="ml-auto rounded-xl bg-orange-50 p-4 text-orange-600">
              <TrendingUp size={28} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">
            Rating Distribution
          </h2>

          <div className="mt-4 space-y-3">
            {ratingDistribution.map((item) => {
              const percentage =
                publishedReviews.length > 0
                  ? (item.count / publishedReviews.length) * 100
                  : 0;

              return (
                <div
                  key={item.rating}
                  className="flex items-center gap-3"
                >
                  <span className="flex w-10 items-center gap-1 text-xs font-medium text-gray-600">
                    {item.rating}
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  </span>

                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-yellow-400 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <span className="w-6 text-right text-xs text-gray-500">
                    {item.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reported reviews notice */}
      {reportedReviews.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle
            size={20}
            className="mt-0.5 shrink-0 text-red-600"
          />
          <div>
            <p className="text-sm font-semibold text-red-800">
              Reviews require moderation
            </p>
            <p className="mt-1 text-sm text-red-700">
              There are {reportedReviews.length} reported reviews. Review
              the report details before deciding whether to keep or hide
              them.
            </p>
          </div>

          <button
            onClick={() => {
              setStatusFilter("Reported");
              setCurrentPage(1);
            }}
            className="ml-auto shrink-0 text-xs font-semibold text-red-700 underline"
          >
            Review
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search buyer, product, store or review..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <Filter
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={ratingFilter}
              onChange={(e) => {
                setRatingFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-700 outline-none focus:border-blue-500"
            >
              <option value="all">All ratings</option>
              <option value="5">5 stars</option>
              <option value="4">4 stars</option>
              <option value="3">3 stars</option>
              <option value="2">2 stars</option>
              <option value="1">1 star</option>
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="all">All statuses</option>
            <option value="Published">Published</option>
            <option value="Reported">Reported</option>
            <option value="Hidden">Hidden</option>
          </select>
        </div>
      </div>

      {/* Reviews table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              Customer Reviews
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredReviews.length} review(s) found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Buyer</th>
                <th className="px-5 py-3 font-semibold">Product / Store</th>
                <th className="px-5 py-3 font-semibold">Rating</th>
                <th className="px-5 py-3 font-semibold">Review</th>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {review.buyer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.buyerEmail}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {review.product}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.store}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.rating}/5
                    </p>
                  </td>

                  <td className="max-w-[250px] px-5 py-4">
                    <p className="truncate text-sm font-medium text-gray-800">
                      {review.title}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-500">
                      {review.comment}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(review.date)}
                  </td>

                  <td className="px-5 py-4">
                    <ReviewStatusBadge status={review.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedReview(review)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedReviews.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <MessageSquare
                      size={26}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 font-medium text-gray-800">
                      No reviews found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
          <p className="text-xs text-gray-500">
            Showing{" "}
            {filteredReviews.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            to{" "}
            {Math.min(
              currentPage * itemsPerPage,
              filteredReviews.length
            )}{" "}
            of {filteredReviews.length} reviews
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Review details modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
              <div>
                <h2 className="font-bold text-gray-900">
                  Review Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Review #{selectedReview.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedReview(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <ReviewStatusBadge status={selectedReview.status} />
                <span className="text-xs text-gray-500">
                  {formatDate(selectedReview.date)}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <StarRating rating={selectedReview.rating} />
                  <span className="text-sm font-semibold text-gray-700">
                    {selectedReview.rating}/5
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-gray-900">
                  {selectedReview.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedReview.comment}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                <ThumbsUp size={17} className="text-gray-500" />
                <span className="text-sm text-gray-600">
                  {selectedReview.helpful} people found this helpful
                </span>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  Buyer Information
                </h4>

                <InfoRow
                  icon={<User size={16} />}
                  label="Buyer"
                  value={selectedReview.buyer}
                />

                <InfoRow
                  icon={<MessageSquare size={16} />}
                  label="Email"
                  value={selectedReview.buyerEmail}
                />
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  Product & Seller
                </h4>

                <InfoRow
                  icon={<MessageSquare size={16} />}
                  label="Product"
                  value={selectedReview.product}
                />

                <InfoRow
                  icon={<Store size={16} />}
                  label="Store"
                  value={selectedReview.store}
                />

                <InfoRow
                  icon={<User size={16} />}
                  label="Seller"
                  value={selectedReview.seller}
                />
              </div>

              {selectedReview.status === "Reported" && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                  <div className="flex items-center gap-2 text-red-700">
                    <Flag size={17} />
                    <h4 className="text-sm font-semibold">
                      Report information
                    </h4>
                  </div>

                  <p className="mt-2 text-sm text-red-700">
                    {selectedReview.reportReason ||
                      "No report reason provided."}
                  </p>
                </div>
              )}

              {selectedReview.adminNote && (
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                  <p className="text-xs font-semibold text-orange-800">
                    Admin note
                  </p>
                  <p className="mt-1 text-sm text-orange-700">
                    {selectedReview.adminNote}
                  </p>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4">
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  Moderation Actions
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedReview.status !== "Published" && (
                    <button
                      onClick={() =>
                        setConfirmAction({
                          review: selectedReview,
                          action: "publish",
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-green-700"
                    >
                      <CheckCircle2 size={15} />
                      Publish Review
                    </button>
                  )}

                  {selectedReview.status !== "Hidden" && (
                    <button
                      onClick={() =>
                        setConfirmAction({
                          review: selectedReview,
                          action: "hide",
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      Hide Review
                    </button>
                  )}
                </div>

                <p className="mt-3 text-xs leading-5 text-gray-400">
                  Hiding a review removes it from public display. It does
                  not permanently delete the review record.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                confirmAction.action === "hide"
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-600"
              }`}
            >
              {confirmAction.action === "hide" ? (
                <Flag size={23} />
              ) : (
                <CheckCircle2 size={23} />
              )}
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              {confirmAction.action === "hide"
                ? "Hide this review?"
                : "Publish this review?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {confirmAction.action === "hide"
                ? "This review will no longer be visible to marketplace users. The review record will be retained."
                : "This review will become visible to marketplace users again."}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    confirmAction.review.id,
                    confirmAction.action === "hide"
                      ? "Hidden"
                      : "Published"
                  )
                }
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
                  confirmAction.action === "hide"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
  color,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  color: "blue" | "orange" | "green" | "red";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500">{description}</p>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-200"
          }
        />
      ))}
    </div>
  );
}

function ReviewStatusBadge({ status }: { status: ReviewStatus }) {
  const styles = {
    Published: "bg-green-50 text-green-700",
    Reported: "bg-red-50 text-red-700",
    Hidden: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="mb-3 flex items-start gap-2">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="break-words text-sm font-medium text-gray-700">
          {value}
        </p>
      </div>
    </div>
  );
}
