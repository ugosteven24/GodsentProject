
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  FolderTree,
  CheckCircle,
  XCircle,
  Package,
  Edit,
  Trash2,
  MoreVertical,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Eye,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

type CategoryStatus = "Active" | "Inactive";

type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  products: number;
  status: CategoryStatus;
  createdAt: string;
};

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    description: "Phones, computers, gadgets and electronic accessories.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    products: 245,
    status: "Active",
    createdAt: "Nov 12, 2026",
  },
  {
    id: 2,
    name: "Fashion",
    slug: "fashion",
    description: "Clothing, fashion accessories and lifestyle products.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500",
    products: 182,
    status: "Active",
    createdAt: "Nov 14, 2026",
  },
  {
    id: 3,
    name: "Beauty & Personal Care",
    slug: "beauty-personal-care",
    description: "Skincare, cosmetics, haircare and personal care products.",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    products: 96,
    status: "Active",
    createdAt: "Nov 15, 2026",
  },
  {
    id: 4,
    name: "Home & Living",
    slug: "home-living",
    description: "Furniture, kitchenware and home decoration.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
    products: 124,
    status: "Active",
    createdAt: "Nov 17, 2026",
  },
  {
    id: 5,
    name: "Shoes",
    slug: "shoes",
    description: "Sneakers, sandals, formal shoes and footwear.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    products: 78,
    status: "Active",
    createdAt: "Nov 18, 2026",
  },
  {
    id: 6,
    name: "Sports & Fitness",
    slug: "sports-fitness",
    description: "Sports equipment, gym accessories and fitness products.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
    products: 42,
    status: "Inactive",
    createdAt: "Nov 20, 2026",
  },
  {
    id: 7,
    name: "Books & Education",
    slug: "books-education",
    description: "Books, educational materials and learning resources.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500",
    products: 31,
    status: "Active",
    createdAt: "Nov 22, 2026",
  },
  {
    id: 8,
    name: "Food & Groceries",
    slug: "food-groceries",
    description: "Packaged foods, groceries and everyday essentials.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
    products: 63,
    status: "Active",
    createdAt: "Nov 25, 2026",
  },
];

const emptyForm = {
  name: "",
  description: "",
  image: "",
  status: "Active" as CategoryStatus,
};

export default function CategoriesPage() {
  const [categories, setCategories] =
    useState<Category[]>(initialCategories);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] =
    useState<Category | null>(null);

  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  const perPage = 6;

  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const inactiveCount = categories.filter(
    (category) => category.status === "Inactive"
  ).length;

  const totalProducts = categories.reduce(
    (sum, category) => sum + category.products,
    0
  );

  const filteredCategories = useMemo(() => {
    const query = search.toLowerCase().trim();

    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(query) ||
        category.slug.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || category.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / perPage)
  );

  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  function openCreateModal() {
    setEditingCategory(null);
    setForm(emptyForm);
    setShowModal(true);
  }

  function openEditModal(category: Category) {
    setEditingCategory(category);
    setForm({
      name: category.name,
      description: category.description,
      image: category.image,
      status: category.status,
    });
    setShowModal(true);
    setOpenMenu(null);
  }

  function createSlug(name: string) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function saveCategory() {
    const name = form.name.trim();

    if (!name) {
      setNotice("Category name is required.");
      return;
    }

    const slug = createSlug(name);

    const duplicate = categories.some(
      (category) =>
        category.slug === slug && category.id !== editingCategory?.id
    );

    if (duplicate) {
      setNotice("A category with this name already exists.");
      return;
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                name,
                slug,
                description: form.description.trim(),
                image: form.image.trim(),
                status: form.status,
              }
            : category
        )
      );

      setNotice("Category updated successfully.");
    } else {
      const newCategory: Category = {
        id: Math.max(0, ...categories.map((category) => category.id)) + 1,
        name,
        slug,
        description: form.description.trim(),
        image: form.image.trim(),
        products: 0,
        status: form.status,
        createdAt: new Date().toLocaleDateString("en-NG", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setCategories((previous) => [newCategory, ...previous]);
      setCurrentPage(1);
      setNotice("Category created successfully.");
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingCategory(null);
  }

  function toggleStatus(category: Category) {
    const nextStatus =
      category.status === "Active" ? "Inactive" : "Active";

    setCategories((previous) =>
      previous.map((item) =>
        item.id === category.id
          ? { ...item, status: nextStatus }
          : item
      )
    );

    setOpenMenu(null);
    setNotice(`${category.name} is now ${nextStatus.toLowerCase()}.`);
  }

  function confirmDelete() {
    if (!deleteCategory) return;

    if (deleteCategory.products > 0) {
      setNotice(
        "This category contains products. Reassign those products before deleting it."
      );
      setDeleteCategory(null);
      return;
    }

    setCategories((previous) =>
      previous.filter((item) => item.id !== deleteCategory.id)
    );

    setDeleteCategory(null);
    setNotice("Category deleted successfully.");
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Catalog</span>
          <span>/</span>
          <span className="text-blue-600">Categories</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Categories
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Organize products into categories across the Sellora marketplace.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <span>{notice}</span>
          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Categories"
          value={categories.length.toString()}
          icon={<FolderTree size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Active Categories"
          value={activeCount.toString()}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <SummaryCard
          title="Inactive Categories"
          value={inactiveCount.toString()}
          icon={<XCircle size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Products Categorized"
          value={totalProducts.toLocaleString()}
          icon={<Package size={21} />}
          color="purple"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", "Active", "Inactive"].map((status) => (
            <button
              key={status}
              onClick={() => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                statusFilter === status
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search categories..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-72"
          />
        </div>
      </div>

      {/* Categories Grid */}
      {paginatedCategories.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {paginatedCategories.map((category) => (
            <div
              key={category.id}
              className="overflow-visible rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
            >
              <div className="relative h-44 overflow-hidden rounded-t-xl bg-gray-100">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <ImageIcon size={40} />
                  </div>
                )}

                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                    category.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {category.status}
                </span>

                <div className="absolute right-3 top-3">
                  <button
                    onClick={() =>
                      setOpenMenu(
                        openMenu === category.id ? null : category.id
                      )
                    }
                    aria-label="Category options"
                    className="rounded-lg bg-white/95 p-2 text-gray-700 shadow hover:bg-white"
                  >
                    <MoreVertical size={18} />
                  </button>

                  {openMenu === category.id && (
                    <div className="absolute right-0 top-11 z-20 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                      <button
                        onClick={() => {
                          setSelectedCategory(category);
                          setOpenMenu(null);
                        }}
                        className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Eye size={15} />
                        View details
                      </button>

                      <button
                        onClick={() => openEditModal(category)}
                        className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Edit size={15} />
                        Edit category
                      </button>

                      <button
                        onClick={() => toggleStatus(category)}
                        className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50"
                      >
                        {category.status === "Active" ? (
                          <ToggleLeft size={15} />
                        ) : (
                          <ToggleRight size={15} />
                        )}
                        {category.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        onClick={() => {
                          setDeleteCategory(category);
                          setOpenMenu(null);
                        }}
                        className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={15} />
                        Delete category
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      /{category.slug}
                    </p>
                  </div>

                  <div className="rounded-lg bg-blue-50 px-3 py-2 text-center">
                    <p className="text-lg font-bold text-blue-700">
                      {category.products}
                    </p>
                    <p className="text-[10px] text-blue-600">Products</p>
                  </div>
                </div>

                <p className="mt-4 min-h-10 text-sm leading-5 text-gray-500">
                  {category.description || "No description provided."}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xs text-gray-400">
                    Created {category.createdAt}
                  </span>

                  <button
                    onClick={() => openEditModal(category)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <Edit size={14} />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
          <FolderTree size={35} className="mx-auto text-gray-300" />
          <h3 className="mt-3 font-semibold text-gray-800">
            No categories found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Try another search or create a new category.
          </p>
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-gray-500">
          Showing{" "}
          {filteredCategories.length === 0
            ? 0
            : (currentPage - 1) * perPage + 1}
          -
          {Math.min(currentPage * perPage, filteredCategories.length)} of{" "}
          {filteredCategories.length} categories
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-sm ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-bold text-gray-900">
                  {editingCategory ? "Edit Category" : "Create Category"}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Add category information for the marketplace.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category Name *
                </label>
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  placeholder="e.g. Electronics"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                  rows={3}
                  placeholder="Describe this category..."
                  className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Image URL
                </label>
                <input
                  value={form.image}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      image: event.target.value,
                    }))
                  }
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
                <p className="mt-1 text-xs text-gray-400">
                  Enter a publicly accessible image URL.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      status: event.target.value as CategoryStatus,
                    }))
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex gap-3 border-t border-gray-100 pt-5">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  onClick={saveCategory}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingCategory ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Details Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h3 className="font-bold text-gray-900">
                Category Details
              </h3>
              <button
                onClick={() => setSelectedCategory(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              {selectedCategory.image ? (
                <img
                  src={selectedCategory.image}
                  alt={selectedCategory.name}
                  className="h-44 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-44 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                  <ImageIcon size={40} />
                </div>
              )}

              <h3 className="mt-4 text-xl font-bold text-gray-900">
                {selectedCategory.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {selectedCategory.description || "No description provided."}
              </p>

              <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
                <DetailRow
                  label="Slug"
                  value={selectedCategory.slug}
                  icon={<FolderTree size={16} />}
                />
                <DetailRow
                  label="Products"
                  value={selectedCategory.products.toString()}
                  icon={<Package size={16} />}
                />
                <DetailRow
                  label="Status"
                  value={selectedCategory.status}
                  icon={<CheckCircle size={16} />}
                />
                <DetailRow
                  label="Created"
                  value={selectedCategory.createdAt}
                  icon={<CheckCircle size={16} />}
                />
              </div>

              <button
                onClick={() => {
                  setSelectedCategory(null);
                  openEditModal(selectedCategory);
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Edit size={16} />
                Edit Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteCategory && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Delete Category?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <strong className="text-gray-800">
                {deleteCategory.name}
              </strong>
              ? This action cannot be undone.
            </p>

            {deleteCategory.products > 0 && (
              <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-700">
                This category currently has {deleteCategory.products} products.
                Reassign those products before deleting the category.
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteCategory(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "orange" | "purple";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-2.5 ${colors[color]}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="truncate text-sm font-medium text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}
