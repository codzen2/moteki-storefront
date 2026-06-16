import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold tracking-tight">MOTEKI</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Premium products, curated for you. Quality craftsmanship meets modern design.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Shop
            </h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Support
            </h4>
            <ul className="mt-3 space-y-2">
              <li>
                <span className="text-sm text-muted-foreground">
                  Contact Us
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Shipping & Returns
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">FAQ</span>
              </li>
            </ul>
          </div>

          {/* Newsletter placeholder */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Stay Connected
            </h4>
            <p className="mt-3 text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Moteki. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
