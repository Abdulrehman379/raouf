import Image from "next/image";

export default function Home() {
  return (
    <section className="text-center py-20">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Website
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        This is a simple Next.js website with clean design and multiple pages.
      </p>

      {/* Image Section */}
      <div className="flex justify-center">
        <Image
          src="/bhatti.jpg" // public folder ke andar rakhi image ka naam
          alt="Bhatti Image"
          width={400}   // image ka width
          height={200}  // image ka height
          className="rounded-full shadow-lg"
        />
      </div>
    </section>
  );
}
