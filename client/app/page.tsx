// app/page.tsx
import { redirect } from "next/navigation";

export default function RootPage() {
  // Redirect to login page
  redirect("/login");
}

// Alternative approach if you want to check auth first:
// 'use client'
//
// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';
//
// export default function RootPage() {
//   const router = useRouter();
//
//   useEffect(() => {
//     // Check if user is already logged in
//     const token = localStorage.getItem('token');
//     const role = localStorage.getItem('userRole');
//
//     if (token && role) {
//       // Redirect based on role
//       if (role === 'admin') {
//         router.push('/admin/dashboard');
//       } else if (role === 'promotor') {
//         router.push('/promotor/daily-task');
//       }
//     } else {
//       // Not logged in, go to login
//       router.push('/login');
//     }
//   }, [router]);
//
//   // Show loading while redirecting
//   return (
//     <div className="min-h-screen bg-teal-600 flex items-center justify-center">
//       <div className="bg-gray-200 border-4 border-t-white border-l-white border-r-gray-800 border-b-gray-800 p-8">
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 border-4 border-gray-400 border-t-blue-600 rounded-full animate-spin"></div>
//           <span className="font-bold text-gray-900">Loading...</span>
//         </div>
//       </div>
//     </div>
//   );
// }
