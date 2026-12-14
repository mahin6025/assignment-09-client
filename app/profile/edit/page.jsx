"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function EditProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false); // <-- নতুন স্টেট
  const [message, setMessage] = useState("");

  // সেশন লোড হলে ফর্মে আগের ডাটা বসানো
  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setImageUrl(session.user.image || "");
    }
  }, [session]);

  // লগইন না থাকলে সাইন-ইন পেজে পাঠিয়ে দেওয়া
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/signin");
    }
  }, [isPending, session, router]);

  // ImgBB-তে ছবি আপলোড করার ফাংশন
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const toastId = toast.loading("Uploading image...");

    const formData = new FormData();
    formData.append("image", file);

    try {
      // এখানে তোমার ImgBB API Key বসাতে হবে
      const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY; 
      
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setImageUrl(data.data.url);
        toast.success("Image uploaded successfully!", { id: toastId }); // আপলোড হওয়া ছবির URL সেট হবে
      } else {
        toast.error("Image upload failed. Please try again.", { id: toastId });
      }
    } catch (error) {
      console.error("ImgBB upload error:", error);
      toast.error("Something went wrong with the upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
     const toastId = toast.loading("Updating profile...");

    try {
      await authClient.updateUser({
        name: name,
        image: imageUrl,
      });

      toast.success("Profile updated successfully!", { id: toastId });
      
      // ১.৫ সেকেন্ড অপেক্ষা করে ড্যাশবোর্ডে নিয়ে যাবে
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh(); 
      }, 1500);

    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (isPending) return <div className="text-center py-20">Loading...</div>;
  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Edit Profile</h1>

        {message && (
          <div className={`mb-4 p-3 rounded-lg text-sm text-center ${message.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-5">
          
          {/* Profile Picture Preview */}
          <div className="flex flex-col items-center mb-4">
            <img
              src={imageUrl || "https://ui-avatars.com/api/?name=" + (name || "User")}
              alt="Profile Preview"
              className="w-24 h-24 rounded-full border-4 border-red-100 object-cover shadow-sm mb-2"
            />
            <p className="text-xs text-gray-500">Preview</p>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none"
              required
            />
          </div>

          {/* Image Upload Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image Upload</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none bg-white"
            />
            {uploading && <p className="text-xs text-red-600 mt-1">Uploading image...</p>}
          </div>

          <button
            type="submit"
            disabled={loading || uploading}
            className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition disabled:opacity-70"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </form>

      </div>
    </div>
  );
}