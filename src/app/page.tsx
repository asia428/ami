import Image from "next/image";

export default function HomePage() {
  return (
    <div className="text-center">
      <Image
        src="/pool.jpg"   // ✅ image from public folder
        alt="Swimming Pool"
        width={800}
        height={400}
        className="rounded-xl shadow-lg mx-auto"
        priority
      />
      <h2 className="text-3xl font-bold mt-6">Welcome to Our Swimming Pool</h2>
      <p className="mt-4 text-lg text-gray-700">
        Enjoy relaxation, training, and fun at our modern swimming pool facility.
      </p>
    </div>
  );
}
