import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Carrot, Edit, KeyRound, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import ActionRow from "../components/common/ActionRow";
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
      <PageHeading title="My profile" />

      {/* The name and email beside the list on computers, above it on phones */}
      <div className="page-width pt-6 pb-16 grid lg:grid-cols-[4fr_7fr] gap-8 lg:gap-16">
        <div className="flex items-center gap-4 self-start min-w-0">
          <Avatar userName={user.userName} avatarColor={user.avatarColor} size="xl" />
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold break-words">{user.userName}</h2>
            <p className="text-muted break-all">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-line">
          <ActionRow
            icon={Edit}
            title="Update profile"
            description="Change your name, email or color"
            onClick={() => setIsEditProfileOpen(true)}
          />
          <ActionRow
            icon={KeyRound}
            title="Change password"
            description="Choose a new password"
            onClick={() => setIsChangePasswordOpen(true)}
          />
          <ActionRow
            icon={Carrot}
            title="My ingredients"
            description="Add, rename or delete your own"
            onClick={() => navigate("/my-ingredients")}
          />
          <ActionRow
            icon={Trash2}
            title="Delete account"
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
