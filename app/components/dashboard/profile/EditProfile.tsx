
"use client";

import { useState } from "react";
import { authClient } from "@/app/lib/auth-client";
import { toast } from "react-toastify";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { Pencil, Loader2, Save, User, Camera } from "lucide-react";
import { userUpdate } from "@/app/lib/action/userProfileUpdate";

type UserInfo = {
  id: string;
  name: string;
  email: string;
  image: string;
};

const EditProfile = ({
  user,
  onUpdated,
}: {
  user: UserInfo;
  onUpdated: (data: Partial<UserInfo>) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image);

  // Update Profile

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate name
    if (!name.trim()) {
      return toast.error("Name is required!");
    }

    // Validate image
    if (!image.trim()) {
      return toast.error("Profile image is required!");
    }

    const userName = name.trim();
    const userImage = image.trim();
    const userId = user.id;

    try {
      setLoading(true);
      console.log({userId, userName, userImage})
      // Update user profile
      const result = await userUpdate(
        userId,
        userName,
        userImage
      );

      if (!result.success) {
        throw new Error(
          result.message || "Failed to update profile!"
        );
      }

      // Update parent component
      onUpdated({
        name: userName,
        image: userImage,
      });

      // Success message
      toast.success("Profile updated successfully!");

      // Close dialog
      setOpen(false);

    } catch (error) {
      console.error("Profile Update Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update profile!"
      );

    } finally {
      setLoading(false);
    }
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>

      {/* Edit Button */}
      <DialogTrigger>
        <Button className="bg-indigo-600 hover:bg-indigo-700">
          <Pencil size={16} className="mr-2" />
          Edit Profile
        </Button>
      </DialogTrigger>

      {/* Modal */}
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl p-0 sm:max-w-lg">

        {/* Header */}
        <div className="rounded-t-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
          <DialogHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <User size={25} />
            </div>

            <DialogTitle className="text-2xl font-bold text-white">
              Edit Your Profile
            </DialogTitle>

            <DialogDescription className="text-indigo-100">
              Update your name and profile picture.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleUpdate} className="space-y-5 p-6">

          {/* Image Preview */}
          <div className="flex flex-col items-center gap-3">
            <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-indigo-100 bg-indigo-50">

              {image ? (
                <img
                  src={image}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-indigo-500">
                  <Camera size={30} />
                </div>
              )}

            </div>

            <p className="text-xs text-slate-500">
              Profile Preview
            </p>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="image">Profile Image URL</Label>

            <Input
              id="image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t pt-5">

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>

          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfile;
