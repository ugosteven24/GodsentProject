
"use client";

import { useRef, useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    Camera,
    UserRound,
    MapPin,
    Globe,
    Save,
    X,
    Image as ImageIcon,

    Loader2,
} from "lucide-react";

export default function EditProfilePage() {
    const avatarInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        fullName: "David Michael",
        username: "david_michael",
        bio: "Tech enthusiast | Entrepreneur | Sharing quality products and great deals. Welcome to my Sellora profile!",
        location: "Owerri, Imo State, Nigeria",
        website: "https://example.com",
        instagram: "",
        facebook: "",
    });

    const [avatar, setAvatar] = useState(
        "https://i.pravatar.cc/300?img=12"
    );

    const [cover, setCover] = useState(
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400"
    );

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (
        e: ChangeEvent<HTMLInputElement>,
        type: "avatar" | "cover"
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setMessage("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setMessage("Image size must not exceed 5MB.");
            return;
        }

        const imageUrl = URL.createObjectURL(file);

        if (type === "avatar") {
            setAvatar(imageUrl);
        } else {
            setCover(imageUrl);
        }

        setMessage("");
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");

        if (!form.fullName.trim()) {
            setMessage("Your full name is required.");
            return;
        }

        if (!form.username.trim()) {
            setMessage("Your username is required.");
            return;
        }

        if (!/^[a-zA-Z0-9_]+$/.test(form.username)) {
            setMessage(
                "Username can only contain letters, numbers and underscores."
            );
            return;
        }

        if (form.bio.length > 300) {
            setMessage("Your bio cannot exceed 300 characters.");
            return;
        }

        setLoading(true);

        try {
            // Connect your updateProfile Server Action here.
            await new Promise((resolve) => setTimeout(resolve, 1000));

            setMessage("Profile updated successfully.");
        } catch {
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-800";

    return (
        <div className="mx-auto max-w-5xl pb-10">

            {/* PAGE HEADER */}
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link
                        href="/profile"
                        className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50"
                    >
                        <ArrowLeft size={19} />
                    </Link>

                    <div>
                        <h1 className="text-xl font-bold text-gray-900">
                            Edit profile
                        </h1>
                        <p className="mt-1 text-xs text-gray-500">
                            Manage your personal information.
                        </p>
                    </div>
                </div>

                <Link
                    href="/profile"
                    className="hidden items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 sm:flex"
                >
                    <X size={15} />
                    Cancel
                </Link>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                {/* EDIT FORM */}
                <div className="space-y-6 lg:col-span-2">

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* PHOTOS */}
                        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                            <div className="border-b border-gray-100 px-5 py-4">
                                <h2 className="font-bold text-gray-900">
                                    Profile photos
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Choose photos that represent you.
                                </p>
                            </div>

                            <div className="p-5">

                                {/* COVER */}
                                <div>
                                    <label className={labelClass}>
                                        Cover photo
                                    </label>

                                    <div className="relative h-40 overflow-hidden rounded-xl bg-gray-100 sm:h-48">
                                        <img
                                            src={cover}
                                            alt="Cover preview"
                                            className="h-full w-full object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => coverInputRef.current?.click()}
                                            className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-black/60 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/80"
                                        >
                                            <Camera size={15} />
                                            Change cover
                                        </button>
                                    </div>

                                    <input
                                        ref={coverInputRef}
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onChange={(e) => handleImageChange(e, "cover")}
                                    />

                                    <p className="mt-2 text-[11px] text-gray-400">
                                        Recommended: wide landscape image. Maximum size: 5MB.
                                    </p>
                                </div>

                                {/* AVATAR */}
                                <div className="mt-7 flex items-center gap-4">
                                    <div className="relative">
                                        <img
                                            src={avatar}
                                            alt="Profile preview"
                                            className="h-24 w-24 rounded-2xl border border-gray-200 object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => avatarInputRef.current?.click()}
                                            className="absolute -bottom-2 -right-2 rounded-full border-2 border-white bg-orange-500 p-2 text-white hover:bg-orange-600"
                                            title="Change profile picture"
                                        >
                                            <Camera size={14} />
                                        </button>
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-gray-800">
                                            Profile picture
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Your photo appears beside your posts and comments.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => avatarInputRef.current?.click()}
                                            className="mt-3 text-xs font-semibold text-orange-600 hover:text-orange-700"
                                        >
                                            Upload new photo
                                        </button>
                                    </div>

                                    <input
                                        ref={avatarInputRef}
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onChange={(e) => handleImageChange(e, "avatar")}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* PERSONAL INFORMATION */}
                        <section className="rounded-2xl border border-gray-200 bg-white">

                            <div className="border-b border-gray-100 px-5 py-4">
                                <div className="flex items-center gap-2">
                                    <UserRound size={18} className="text-orange-500" />
                                    <h2 className="font-bold text-gray-900">
                                        Personal information
                                    </h2>
                                </div>

                                <p className="mt-1 text-xs text-gray-500">
                                    Your name and public profile details.
                                </p>
                            </div>

                            <div className="space-y-5 p-5">

                                <div>
                                    <label className={labelClass}>
                                        Full name
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={form.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className={inputClass}
                                        maxLength={100}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Username
                                    </label>

                                    <div className="flex overflow-hidden rounded-xl border border-gray-200 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
                                        <span className="flex items-center bg-gray-50 px-4 text-sm text-gray-500">
                                            @
                                        </span>

                                        <input
                                            type="text"
                                            name="username"
                                            value={form.username}
                                            onChange={handleChange}
                                            placeholder="your_username"
                                            className="w-full bg-white px-3 py-3 text-sm outline-none"
                                            maxLength={30}
                                        />
                                    </div>

                                    <p className="mt-2 text-[11px] text-gray-400">
                                        Your profile URL will be sellora.com/users/{form.username || "username"}.
                                    </p>
                                </div>

                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <label className="text-sm font-semibold text-gray-800">
                                            Bio
                                        </label>

                                        <span className="text-[11px] text-gray-400">
                                            {form.bio.length}/300
                                        </span>
                                    </div>

                                    <textarea
                                        name="bio"
                                        value={form.bio}
                                        onChange={handleChange}
                                        rows={4}
                                        maxLength={300}
                                        placeholder="Tell people something about yourself..."
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* LOCATION AND WEBSITE */}
                        <section className="rounded-2xl border border-gray-200 bg-white">

                            <div className="border-b border-gray-100 px-5 py-4">
                                <h2 className="font-bold text-gray-900">
                                    Additional information
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Help people know more about you.
                                </p>
                            </div>

                            <div className="space-y-5 p-5">

                                <div>
                                    <label className={labelClass}>
                                        Location
                                    </label>

                                    <div className="relative">
                                        <MapPin
                                            size={17}
                                            className="absolute left-4 top-3.5 text-gray-400"
                                        />

                                        <input
                                            type="text"
                                            name="location"
                                            value={form.location}
                                            onChange={handleChange}
                                            placeholder="City, State, Country"
                                            className={`${inputClass} pl-11`}
                                            maxLength={150}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Website
                                    </label>

                                    <div className="relative">
                                        <Globe
                                            size={17}
                                            className="absolute left-4 top-3.5 text-gray-400"
                                        />

                                        <input
                                            type="url"
                                            name="website"
                                            value={form.website}
                                            onChange={handleChange}
                                            placeholder="https://yourwebsite.com"
                                            className={`${inputClass} pl-11`}
                                            maxLength={255}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SOCIAL LINKS */}
                        <section className="rounded-2xl border border-gray-200 bg-white">

                            <div className="border-b border-gray-100 px-5 py-4">
                                <h2 className="font-bold text-gray-900">
                                    Social media links
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Add your social media profiles.
                                </p>
                            </div>

                            <div className="space-y-5 p-5">

                                <div>
                                    <label className={labelClass}>
                                        Instagram
                                    </label>

                                    <div className="relative">
                                        <Globe
                                            size={17}
                                            className="absolute left-4 top-3.5 text-gray-400"
                                        />

                                        <input
                                            type="text"
                                            name="instagram"
                                            value={form.instagram}
                                            onChange={handleChange}
                                            placeholder="https://instagram.com/username"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Facebook
                                    </label>

                                    <div className="relative">
                                        <Globe
                                            size={17}
                                            className="absolute left-4 top-3.5 text-gray-400"
                                        />

                                        <input
                                            type="text"
                                            name="facebook"
                                            value={form.facebook}
                                            onChange={handleChange}
                                            placeholder="https://facebook.com/username"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FEEDBACK */}
                        {message && (
                            <div
                                className={`rounded-xl border px-4 py-3 text-sm ${message.includes("successfully")
                                    ? "border-green-200 bg-green-50 text-green-700"
                                    : "border-red-200 bg-red-50 text-red-700"
                                    }`}
                            >
                                {message}
                            </div>
                        )}

                        {/* FORM BUTTONS */}
                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <Link
                                href="/profile"
                                className="flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={17} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={17} />
                                        Save changes
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>

                {/* LIVE PREVIEW */}
                <aside className="space-y-5 lg:sticky lg:top-24">

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        <div className="border-b border-gray-100 px-4 py-4">
                            <h3 className="font-bold text-gray-900">
                                Profile preview
                            </h3>
                            <p className="mt-1 text-xs text-gray-500">
                                This is how your profile information may appear.
                            </p>
                        </div>

                        <div>
                            <img
                                src={cover}
                                alt="Cover preview"
                                className="h-28 w-full object-cover"
                            />

                            <div className="px-4 pb-5">
                                <img
                                    src={avatar}
                                    alt="Avatar preview"
                                    className="-mt-9 h-20 w-20 rounded-2xl border-4 border-white object-cover"
                                />

                                <h3 className="mt-3 font-bold text-gray-900">
                                    {form.fullName || "Your name"}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    @{form.username || "username"}
                                </p>

                                <p className="mt-4 text-xs leading-relaxed text-gray-600">
                                    {form.bio || "Your biography will appear here."}
                                </p>

                                {form.location && (
                                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                                        <MapPin size={14} />
                                        {form.location}
                                    </div>
                                )}

                                {form.website && (
                                    <div className="mt-2 flex items-center gap-2 break-all text-xs text-orange-600">
                                        <Globe size={14} />
                                        {form.website}
                                    </div>
                                )}

                                <div className="mt-5 flex gap-6 border-t border-gray-100 pt-4">
                                    <div>
                                        <p className="font-bold text-gray-900">1,240</p>
                                        <p className="text-[10px] text-gray-500">Followers</p>
                                    </div>

                                    <div>
                                        <p className="font-bold text-gray-900">385</p>
                                        <p className="text-[10px] text-gray-500">Following</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                        <div className="flex items-center gap-2">
                            <ImageIcon size={17} className="text-orange-600" />
                            <h3 className="text-sm font-bold text-gray-900">
                                Profile tips
                            </h3>
                        </div>

                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-gray-600">
                            <li>• Use a clear profile picture.</li>
                            <li>• Write a short and meaningful biography.</li>
                            <li>• Keep your username easy to remember.</li>
                            <li>• Add your location so people can find you.</li>
                        </ul>
                    </div>

                </aside>
            </div>
        </div>
    );
}
