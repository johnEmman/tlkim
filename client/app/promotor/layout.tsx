import Navbar from "@/components/Navbar";

export default function PromotorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className=" h-screen overflow-auto bg-white
px-4 py-6
sm:px-8 sm:py-10
md:px-20 md:py-16
lg:px-40 lg:py-20
xl:px-60"
    >
      {/* Top Navbar */}
      <Navbar />

      {/* Page Content */}
      <main>{children}</main>
    </div>
  );
}
