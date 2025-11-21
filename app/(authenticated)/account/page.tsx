import { UserButton } from "@clerk/nextjs";

export default function AccountPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-4">Account Settings</h1>
      <div className="flex gap-4">
        <p className="text-gray-400">Manage your profile and subscription.</p>
        <div><UserButton /></div>
      </div>
    </div>
  );
}
