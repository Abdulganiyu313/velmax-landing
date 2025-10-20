export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-bold text-velmax-primary">
        Welcome to VELMAX Agritech LTD
      </h1>
      <p className="mt-4 max-w-lg text-gray-600">
        Africa’s trusted livestock marketplace — connecting suppliers, buyers,
        and logistics under one ecosystem.
      </p>
      <a
        href="#wishlist"
        className="mt-8 inline-block rounded-md bg-velmax-accent px-6 py-3 font-semibold text-white hover:bg-green-500"
      >
        Join the Wishlist
      </a>
    </main>
  );
}
