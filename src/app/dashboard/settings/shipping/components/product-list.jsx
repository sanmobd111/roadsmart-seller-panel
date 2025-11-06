import { Package } from "lucide-react"
import Link from "next/link"

export default function ProductsList() {
  const products = [
    { name: "Brake Shoes", variants: null },
    { name: "Brake Pad Replacement", variants: "3 of 3 variants" },
    { name: "Struts BMW", variants: null },
    { name: "Tune up - scheduled maintenance", variants: "4 of 4 variants" },
    { name: "Brake Repair", variants: null },
  ]

  return (
    <div>
      <h2 className="text-lg font-medium mb-2">Products</h2>
      <p className="text-paragraph text-sm mb-4">
        All products not in other profiles. Newly created products are added to this profile.
      </p>

      <div className="border rounded-lg">
        {products.map((product, index) => (
          <div key={index} className={`p-4 flex items-center ${index !== products.length - 1 ? "border-b" : ""}`}>
            <Package className="h-5 w-5 text-gray-400 mr-4" />
            <div>
              <p className="font-medium">{product.name}</p>
              {product.variants && <p className="text-paragraph text-sm">{product.variants}</p>}
            </div>
          </div>
        ))}
      </div>

      <p className="text-paragraph text-sm mt-4">
        To charge different rates for only certain products, create a new profile in{" "}
        <Link href="#" className="text-primary hover:underline">
          shipping settings
        </Link>
      </p>
    </div>
  )
}
