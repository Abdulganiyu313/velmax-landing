import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[80vh] pt-28 text-center bg-velmax-sand">
      <h1 className="text-5xl sm:text-6xl font-bold text-velmax-primary max-w-3xl">
        Empowering Africa’s Livestock Economy
      </h1>
      <p className="mt-6 text-lg text-gray-700 max-w-2xl">
        Connecting verified Northern suppliers to Southern buyers with VAGS
        grading, logistics, and flexible payments.
      </p>
      <Button
        size="lg"
        className="mt-8"
        onClick={() =>
          document
            .getElementById("wishlist")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Join the Wishlist
      </Button>

      <div id="wishlist" className="mt-16 w-full max-w-md">
        <Card className="w-full">
          <h3 className="text-xl font-semibold text-velmax-primary mb-4">
            Get early access
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            Join our wishlist and be among the first to experience Africa’s
            trusted livestock marketplace.
          </p>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border rounded-md p-2"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full border rounded-md p-2"
            />
            <Button type="submit" className="w-full">
              Join Now
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
