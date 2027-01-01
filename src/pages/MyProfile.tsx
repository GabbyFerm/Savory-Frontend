import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Carrot, Edit, KeyRound, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import ActionCard from "../components/common/ActionCard";
import Avatar from "../components/common/Avatar";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import ChangePasswordModal from "../components/profile/ChangePasswordModal";
import DeleteAccountModal from "../components/profile/DeleteAccountModal";
import EditProfileModal from "../components/profile/EditProfileModal";
import { useAuth } from "../context/AuthContext";
import type { AuthResponse, User } from "../types";
import { extractErrorMessage } from "../utils/errorHandler";

/** The user page, where users see and change their own account */
export default function MyProfile() {
  const { user, setUser, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);

  // The modals stay open if these throw, so the user can correct the form and try again
  const handleUpdateProfile = async (userName: string, email: string, avatarColor: string) => {
    try {
      const response = await api.put<User>("/profile", { userName, email, avatarColor });

      // The new name and color show everywhere, because all pages read the user from AuthContext
      setUser(response.data);
      toast.success("Profile updated successfully!");
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error, "Failed to update profile"));
      throw error;
    }
  };

  const handleChangePassword = async (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ) => {
    try {
      const response = await api.put<AuthResponse>("/profile/password", {
        currentPassword,
        newPassword,
        confirmPassword,
      });

      // The old refresh token stops working when the password changes, so save the new tokens
      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);

      toast.success("Password changed successfully!");
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error, "Failed to change password"));
      throw error;
    }
  };

  if (!user) return null;

  return (
    <Layout>
      <PageHeading title="My Profile" />

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex flex-col items-center text-center mb-10">
          <Avatar
            userName={user.userName}
            avatarColor={user.avatarColor}
            size="xl"
            className="mb-4"
          />
          <h3 className="font-semibold text-darkTeal text-xl break-all">{user.userName}</h3>
          <p className="text-darkTeal/70 break-all">{user.email}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <ActionCard
            icon={Edit}
            title="Update Profile"
            description="Change your name, email or color"
            onClick={() => setIsEditProfileOpen(true)}
          />
          <ActionCard
            icon={KeyRound}
            title="Change Password"
            description="Choose a new password"
            onClick={() => setIsChangePasswordOpen(true)}
          />
          <ActionCard
            icon={Carrot}
            title="My Ingredients"
            description="Add, rename or delete your own"
            onClick={() => navigate("/my-ingredients")}
          />
          <ActionCard
            icon={Trash2}
            title="Delete Account"
            description="Remove your account and recipes"
            onClick={() => setIsDeleteAccountOpen(true)}
            isDanger
          />
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        currentUserName={user.userName}
        currentEmail={user.email}
        currentAvatarColor={user.avatarColor}
        onSave={handleUpdateProfile}
      />

      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        onSave={handleChangePassword}
      />

      <DeleteAccountModal
        isOpen={isDeleteAccountOpen}
        onClose={() => setIsDeleteAccountOpen(false)}
        onDelete={deleteAccount}
      />
    </Layout>
  );
}
