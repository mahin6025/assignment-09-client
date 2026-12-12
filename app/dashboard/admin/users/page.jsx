"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";

export default function ManageUsers() {
  const { data: session, isPending } = authClient.useSession();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending || !session) return;

    const fetchUsers = async () => {
      try {
        const { data: tokenData } = await authClient.token();
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/users`, {
  headers: { "Authorization": `Bearer ${tokenData?.token}` }
});

        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        }
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [session, isPending]);

  if (isPending || loading) {
    return <div className="text-center py-20">Loading users...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Manage Users</h1>
        <p className="text-gray-600 mt-2">View and manage all registered users of PizzaHub.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">PizzaHub People</h2>
          <span className="text-sm text-gray-500 font-medium">Total: {users.length}</span>
        </div>

        {/* Users Table */}
        {users.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">User</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Role</th>
                  <th className="p-4 font-semibold">Premium</th>
                  <th className="p-4 font-semibold">Joined Date</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img 
                        src={user.image || `https://ui-avatars.com/api/?name=${user.name || 'User'}&background=CC0000&color=fff`} 
                        alt={user.name} 
                        className="w-10 h-10 rounded-full object-cover border border-gray-200" 
                      />
                      <span className="font-bold text-gray-900">{user.name}</span>
                    </td>
                    <td className="p-4 text-gray-600">{user.email}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        user.role === "vendor" ? "bg-purple-100 text-purple-700" :
                        user.role === "admin" ? "bg-blue-100 text-blue-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      {user.premium ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-green-100 text-green-700">
                          Premium
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                    <td className="p-4 text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Users Found</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              There are no registered users at the moment. Once users sign up, they will appear here.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}