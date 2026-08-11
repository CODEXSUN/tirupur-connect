import { useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BoxesIcon,
  Building2Icon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  CircleOffIcon,
  Clock3Icon,
  FactoryIcon,
  EllipsisVerticalIcon,
  PencilIcon,
  PackageCheckIcon,
  PlusIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShirtIcon,
  Trash2Icon,
  UsersRoundIcon
} from "lucide-react";
import { apiPost } from "../../shared/api/platform-api";

export type MarketplaceView = "overview" | "categories" | "suppliers" | "requirements" | "orders";

type Subcategory = {
  name: string;
  detail: string;
  count: string;
  image?: string;
  suspended?: boolean;
};
type Category = {
  name: string;
  detail: string;
  count: string;
  image: string;
  subcategories: Subcategory[];
  suspended?: boolean;
};
type Product = {
  name: string;
  detail: string;
  priceMin: number;
  priceMax: number;
  moq: string;
  image: string;
  suspended?: boolean;
};

const categories: Category[] = [
  {
    name: "T-Shirts & Polos",
    detail: "Cotton, organic and performance knits",
    count: "1,240+ products",
    image: "/images/categories/tshirts-polos.jpg",
    subcategories: [
      {
        name: "Crew-neck T-Shirts",
        detail: "Classic jersey essentials for retail and private labels",
        count: "420 products"
      },
      { name: "Polo Shirts", detail: "Pique, jersey and performance polos", count: "310 products" },
      {
        name: "Oversized T-Shirts",
        detail: "Heavyweight and fashion-forward silhouettes",
        count: "275 products"
      },
      {
        name: "Organic Basics",
        detail: "Certified organic cotton everyday ranges",
        count: "235 products"
      }
    ]
  },
  {
    name: "Kidswear",
    detail: "Safe, soft and export-ready collections",
    count: "680+ products",
    image: "/images/categories/kids-babywear.jpg",
    subcategories: [
      {
        name: "Babywear",
        detail: "Soft rompers, bodysuits and starter sets",
        count: "190 products"
      },
      {
        name: "Kids T-Shirts",
        detail: "Printed and solid everyday knit tops",
        count: "175 products"
      },
      {
        name: "Sleep Sets",
        detail: "Comfort-focused pyjama and lounge sets",
        count: "165 products"
      },
      {
        name: "School Essentials",
        detail: "Durable polos, trackwear and basics",
        count: "150 products"
      }
    ]
  },
  {
    name: "Activewear",
    detail: "Moisture-wicking and technical fabrics",
    count: "520+ products",
    image: "/images/categories/activewear.jpg",
    subcategories: [
      {
        name: "Performance Tops",
        detail: "Breathable training tees and tanks",
        count: "155 products"
      },
      {
        name: "Leggings & Tights",
        detail: "Stretch performance bottoms and base layers",
        count: "135 products"
      },
      {
        name: "Athleisure",
        detail: "Lifestyle joggers, hoodies and co-ords",
        count: "125 products"
      },
      { name: "Teamwear", detail: "Custom jerseys and training uniforms", count: "105 products" }
    ]
  },
  {
    name: "Innerwear",
    detail: "Comfort basics and private-label ranges",
    count: "410+ products",
    image: "/images/categories/innerwear.jpg",
    subcategories: [
      {
        name: "Men's Basics",
        detail: "Vests, briefs and everyday essentials",
        count: "125 products"
      },
      {
        name: "Women's Basics",
        detail: "Camisoles, slips and comfort layers",
        count: "110 products"
      },
      {
        name: "Thermal Layers",
        detail: "Warm knitted base-layer programmes",
        count: "90 products"
      },
      {
        name: "Seamless Essentials",
        detail: "Modern stretch and low-seam ranges",
        count: "85 products"
      }
    ]
  },
  {
    name: "Nightwear",
    detail: "Cotton sets, loungewear and sleepwear",
    count: "360+ products",
    image: "/images/categories/night-loungewear.jpg",
    subcategories: [
      {
        name: "Pyjama Sets",
        detail: "Coordinated cotton and blended sleep sets",
        count: "110 products"
      },
      {
        name: "Loungewear",
        detail: "Relaxed separates and comfortable co-ords",
        count: "95 products"
      },
      {
        name: "Night Dresses",
        detail: "Soft knitted sleep dresses and gowns",
        count: "85 products"
      },
      { name: "Robes", detail: "Lightweight jersey and textured knit robes", count: "70 products" }
    ]
  },
  {
    name: "Knitted Fabrics",
    detail: "Single jersey, rib, interlock and fleece",
    count: "790+ products",
    image: "/images/categories/knitted-fabrics.jpg",
    subcategories: [
      {
        name: "Single Jersey",
        detail: "Versatile cotton and blended jersey fabrics",
        count: "245 products"
      },
      {
        name: "Rib & Interlock",
        detail: "Structured stretch knits for premium basics",
        count: "205 products"
      },
      { name: "Fleece", detail: "Brushed, loopback and performance fleece", count: "180 products" },
      {
        name: "Sustainable Fabrics",
        detail: "Organic, recycled and regenerated knits",
        count: "160 products"
      }
    ]
  }
];

const suppliers = [
  {
    name: "Aadhira Knits",
    specialty: "Organic cotton essentials",
    market: "EU · UK",
    markets: ["Europe", "UK"],
    capabilities: ["Organic cotton", "T-Shirts & Polos"],
    capacity: "80K pcs/month",
    capacityValue: 80,
    since: "2008",
    moq: "500 pieces",
    leadTime: "30–45 days",
    certifications: ["GOTS", "OEKO-TEX", "SEDEX"]
  },
  {
    name: "Kongu Apparels",
    specialty: "Performance & activewear",
    market: "USA · UAE",
    markets: ["USA", "Middle East"],
    capabilities: ["Activewear", "Performance knits"],
    capacity: "120K pcs/month",
    capacityValue: 120,
    since: "2012",
    moq: "750 pieces",
    leadTime: "35–50 days",
    certifications: ["GRS", "WRAP", "ISO 9001"]
  },
  {
    name: "Noyyal Textiles",
    specialty: "Kidswear & babywear",
    market: "EU · Australia",
    markets: ["Europe", "Australia"],
    capabilities: ["Kidswear", "Babywear"],
    capacity: "65K pcs/month",
    capacityValue: 65,
    since: "2004",
    moq: "600 pieces",
    leadTime: "30–40 days",
    certifications: ["BSCI", "OEKO-TEX", "GOTS"]
  },
  {
    name: "Vetri Garments",
    specialty: "Private-label fashion knits",
    market: "Global",
    markets: ["Global"],
    capabilities: ["Private label", "Fashion knits"],
    capacity: "95K pcs/month",
    capacityValue: 95,
    since: "2010",
    moq: "500 pieces",
    leadTime: "35–45 days",
    certifications: ["SEDEX", "ISO 9001"]
  },
  {
    name: "Amaravathi Clothing",
    specialty: "Nightwear & loungewear",
    market: "UK · Canada",
    markets: ["UK", "Canada"],
    capabilities: ["Nightwear", "Loungewear"],
    capacity: "55K pcs/month",
    capacityValue: 55,
    since: "2015",
    moq: "400 pieces",
    leadTime: "30–45 days",
    certifications: ["BSCI", "OEKO-TEX"]
  },
  {
    name: "Tirupur Fabric Works",
    specialty: "Jersey, rib & fleece fabrics",
    market: "Asia · Europe",
    markets: ["Asia", "Europe"],
    capabilities: ["Knitted fabrics", "Fabric processing"],
    capacity: "150K kg/month",
    capacityValue: 150,
    since: "2001",
    moq: "300 kg",
    leadTime: "20–30 days",
    certifications: ["GOTS", "GRS", "ISO 14001"]
  }
];

const requirements = [
  {
    title: "240 GSM oversized organic tees",
    buyer: "German fashion retailer",
    quantity: "18,000 pcs",
    due: "Quotes close in 3 days",
    tags: ["GOTS", "Organic cotton"]
  },
  {
    title: "Kids printed pyjama sets",
    buyer: "Australian distributor",
    quantity: "12,500 sets",
    due: "Quotes close in 5 days",
    tags: ["OEKO-TEX", "Azo free"]
  },
  {
    title: "Performance polo shirts",
    buyer: "UAE uniform supplier",
    quantity: "30,000 pcs",
    due: "Quotes close in 7 days",
    tags: ["Recycled poly", "Moisture wicking"]
  }
];

export function ConnectMarketplaceWorkspace({ view }: { view: MarketplaceView }) {
  if (view === "categories") return <Categories />;
  if (view === "suppliers") return <Suppliers />;
  if (view === "requirements") return <Requirements />;
  if (view === "orders") return <Orders />;
  return <Overview />;
}

function Overview() {
  return (
    <section className="tc-stack" aria-label="Marketplace overview">
      <div className="tc-stats">
        <Metric icon={Building2Icon} value="850+" label="Directory manufacturers" />
        <Metric icon={ShirtIcon} value="4,000+" label="Knitted products" />
        <Metric icon={UsersRoundIcon} value="1,600+" label="Active global buyers" />
        <Metric icon={PackageCheckIcon} value="₹280 Cr+" label="Sourcing opportunities" />
      </div>
      <SectionHeading
        eyebrow="Source by category"
        title="Everything knitted, made in Tirupur"
        copy="From yarn and fabric to finished garments, find specialists across the complete value chain."
      />
      <div className="tc-category-grid">
        {categories.slice(0, 4).map((category) => (
          <CategoryCard
            key={category.name}
            onSelect={() =>
              window.location.assign(
                `/app/connect/categories?category=${encodeURIComponent(category.name)}`
              )
            }
            {...category}
          />
        ))}
      </div>
      <SectionHeading
        eyebrow="Trusted supply"
        title="Featured manufacturer profiles"
        copy="Production partners reviewed for capability, compliance and export readiness."
      />
      <div className="tc-supplier-grid">
        {suppliers.slice(0, 3).map((supplier) => (
          <SupplierCard
            key={supplier.name}
            onSelect={() =>
              window.location.assign(
                `/app/connect/suppliers?company=${encodeURIComponent(supplier.name)}`
              )
            }
            {...supplier}
          />
        ))}
      </div>
    </section>
  );
}

function Categories() {
  const [categoryItems, setCategoryItems] = useState<Category[]>(categories);
  const [selected, setSelected] = useState<Category | null>(() => {
    const requested = new URLSearchParams(window.location.search).get("category");
    return categories.find((category) => category.name === requested) ?? null;
  });
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);
  const [categoryForm, setCategoryForm] = useState<{ open: boolean; editing: Category | null }>({
    open: false,
    editing: null
  });
  const [subcategoryForm, setSubcategoryForm] = useState<{
    open: boolean;
    editing: Subcategory | null;
  }>({ open: false, editing: null });
  const [productForm, setProductForm] = useState<{ open: boolean; editing: Product | null }>({
    open: false,
    editing: null
  });
  const [custom, setCustom] = useState<Record<string, Subcategory[]>>({});
  const [products, setProducts] = useState<Record<string, Product[]>>({});
  function saveCategory(next: Omit<Category, "subcategories">) {
    setCategoryItems((current) =>
      categoryForm.editing
        ? current.map((item) =>
            item.name === categoryForm.editing!.name
              ? {
                  ...next,
                  subcategories: item.subcategories,
                  ...(item.suspended ? { suspended: true } : {})
                }
              : item
          )
        : [...current, { ...next, subcategories: [] }]
    );
    setCategoryForm({ open: false, editing: null });
  }
  if (categoryForm.open)
    return (
      <section className="tc-stack tc-category-upsert-page">
        <button
          className="tc-back-button"
          onClick={() => setCategoryForm({ open: false, editing: null })}
          type="button"
        >
          <ChevronLeftIcon /> Back to categories
        </button>
        <SectionHeading
          eyebrow={categoryForm.editing ? "Category management" : "Product discovery"}
          title={
            categoryForm.editing ? `Edit ${categoryForm.editing.name}` : "Create a new category"
          }
          copy="Maintain the category information and visual presented throughout the marketplace workspace."
        />
        <CategoryUpsertForm
          category={categoryForm.editing}
          onCancel={() => setCategoryForm({ open: false, editing: null })}
          onSave={saveCategory}
        />
      </section>
    );
  if (!selected)
    return (
      <section className="tc-stack">
        <div className="tc-heading-row">
          <SectionHeading
            eyebrow="Product discovery"
            title="Knitted garment categories"
            copy="Explore Tirupur's deep manufacturing capability across apparel, fabrics and value-added processes."
          />
          <button
            className="tc-primary"
            onClick={() => setCategoryForm({ open: true, editing: null })}
            type="button"
          >
            <PlusIcon /> Add category
          </button>
        </div>
        <div className="tc-category-grid">
          {categoryItems.map((category) => (
            <CategoryCard
              key={category.name}
              onDelete={() => {
                if (window.confirm(`Force delete ${category.name}? This action cannot be undone.`))
                  setCategoryItems((current) =>
                    current.filter((item) => item.name !== category.name)
                  );
              }}
              onEdit={() => setCategoryForm({ open: true, editing: category })}
              onSelect={() => setSelected(category)}
              onSuspend={() =>
                setCategoryItems((current) =>
                  current.map((item) =>
                    item.name === category.name ? { ...item, suspended: !item.suspended } : item
                  )
                )
              }
              {...category}
            />
          ))}
        </div>
      </section>
    );
  const items: Subcategory[] = custom[selected.name] ?? [...selected.subcategories];
  if (selectedSubcategory) {
    const productKey = `${selected.name}/${selectedSubcategory.name}`;
    const productItems =
      products[productKey] ??
      seedProducts(selectedSubcategory, selectedSubcategory.image || selected.image);
    if (productForm.open)
      return (
        <section className="tc-stack tc-category-upsert-page">
          <button
            className="tc-back-button"
            onClick={() => setProductForm({ open: false, editing: null })}
            type="button"
          >
            <ChevronLeftIcon /> Back to {selectedSubcategory.name}
          </button>
          <SectionHeading
            eyebrow="Product management"
            title={
              productForm.editing ? `Edit ${productForm.editing.name}` : "Create a new product"
            }
            copy={`Maintain product information, pricing and imagery inside ${selectedSubcategory.name}.`}
          />
          <ProductUpsertForm
            fallbackImage={selectedSubcategory.image || selected.image}
            onCancel={() => setProductForm({ open: false, editing: null })}
            onSave={(next) => {
              setProducts((current) => ({
                ...current,
                [productKey]: productForm.editing
                  ? productItems.map((item) =>
                      item.name === productForm.editing!.name
                        ? { ...next, ...(item.suspended ? { suspended: true } : {}) }
                        : item
                    )
                  : [...productItems, next]
              }));
              setProductForm({ open: false, editing: null });
            }}
            product={productForm.editing}
          />
        </section>
      );
    return (
      <section className="tc-stack tc-product-view">
        <div className="tc-subcategory-top">
          <button
            className="tc-back-button"
            onClick={() => {
              setSelectedSubcategory(null);
              setProductForm({ open: false, editing: null });
            }}
            type="button"
          >
            <ChevronLeftIcon /> Back to {selected.name}
          </button>
          <button
            className="tc-primary"
            onClick={() => setProductForm({ open: true, editing: null })}
            type="button"
          >
            <PlusIcon /> Add product
          </button>
        </div>
        <SectionHeading
          eyebrow="Product catalogue"
          title={selectedSubcategory.name}
          copy={`${selectedSubcategory.detail}. Compare available products and indicative wholesale price ranges.`}
        />
        <div className="tc-product-grid">
          {productItems.map((product, index) => (
            <ProductCard
              item={product}
              key={`${product.name}-${index}`}
              onDelete={() => {
                if (window.confirm(`Force delete ${product.name}? This action cannot be undone.`))
                  setProducts((current) => ({
                    ...current,
                    [productKey]: productItems.filter((item) => item.name !== product.name)
                  }));
              }}
              onEdit={() => setProductForm({ open: true, editing: product })}
              onSelect={() => setProductForm({ open: true, editing: product })}
              onSuspend={() =>
                setProducts((current) => ({
                  ...current,
                  [productKey]: productItems.map((item) =>
                    item.name === product.name ? { ...item, suspended: !item.suspended } : item
                  )
                }))
              }
            />
          ))}
        </div>
      </section>
    );
  }
  if (subcategoryForm.open)
    return (
      <section className="tc-stack tc-category-upsert-page">
        <button
          className="tc-back-button"
          onClick={() => setSubcategoryForm({ open: false, editing: null })}
          type="button"
        >
          <ChevronLeftIcon /> Back to {selected.name}
        </button>
        <SectionHeading
          eyebrow="Subcategory management"
          title={
            subcategoryForm.editing
              ? `Edit ${subcategoryForm.editing.name}`
              : "Create a new subcategory"
          }
          copy={`Maintain the product group information and image inside ${selected.name}.`}
        />
        <SubcategoryUpsertForm
          fallbackImage={selected.image}
          onCancel={() => setSubcategoryForm({ open: false, editing: null })}
          onSave={(next) => {
            setCustom((current) => ({
              ...current,
              [selected.name]: subcategoryForm.editing
                ? items.map((item) =>
                    item.name === subcategoryForm.editing!.name
                      ? { ...next, ...(item.suspended ? { suspended: true } : {}) }
                      : item
                  )
                : [...items, next]
            }));
            setSubcategoryForm({ open: false, editing: null });
          }}
          subcategory={subcategoryForm.editing}
        />
      </section>
    );
  return (
    <section className="tc-stack tc-subcategory-view">
      <div className="tc-subcategory-top">
        <button
          className="tc-back-button"
          onClick={() => {
            setSelected(null);
            setSubcategoryForm({ open: false, editing: null });
          }}
          type="button"
        >
          <ChevronLeftIcon /> All categories
        </button>
        <button
          className="tc-primary"
          onClick={() => setSubcategoryForm({ open: true, editing: null })}
          type="button"
        >
          <PlusIcon /> Add subcategory
        </button>
      </div>
      <SectionHeading
        eyebrow="Product discovery"
        title={selected.name}
        copy={`${selected.detail}. Browse specialist product groups and manufacturing capabilities.`}
      />
      <div className="tc-subcategory-grid">
        {items.map((item, index) => (
          <SubcategoryCard
            image={item.image || selected.image}
            item={item}
            key={`${item.name}-${index}`}
            onDelete={() => {
              if (window.confirm(`Force delete ${item.name}? This action cannot be undone.`))
                setCustom((current) => ({
                  ...current,
                  [selected.name]: items.filter((entry) => entry.name !== item.name)
                }));
            }}
            onEdit={() => setSubcategoryForm({ open: true, editing: item })}
            onSelect={() => setSelectedSubcategory(item)}
            onSuspend={() =>
              setCustom((current) => ({
                ...current,
                [selected.name]: items.map((entry) =>
                  entry.name === item.name ? { ...entry, suspended: !entry.suspended } : entry
                )
              }))
            }
          />
        ))}
      </div>
    </section>
  );
}
function Suppliers() {
  const [selectedSupplier, setSelectedSupplier] = useState<(typeof suppliers)[number] | null>(
    () => {
      const requested = new URLSearchParams(window.location.search).get("company");
      return suppliers.find((supplier) => supplier.name === requested) ?? null;
    }
  );
  const [query, setQuery] = useState("");
  const [capability, setCapability] = useState("All capabilities");
  const [market, setMarket] = useState("All markets");
  const [capacity, setCapacity] = useState("Any capacity");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const capabilityOptions = [
    "All capabilities",
    ...Array.from(new Set(suppliers.flatMap((supplier) => supplier.capabilities))).sort()
  ];
  const marketOptions = [
    "All markets",
    ...Array.from(new Set(suppliers.flatMap((supplier) => supplier.markets))).sort()
  ];
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = suppliers.filter((supplier) => {
    const matchesQuery =
      !normalizedQuery ||
      [supplier.name, supplier.specialty, supplier.market, ...supplier.capabilities].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      );
    const matchesCapability =
      capability === "All capabilities" || supplier.capabilities.includes(capability);
    const matchesMarket = market === "All markets" || supplier.markets.includes(market);
    const matchesCapacity =
      capacity === "Any capacity" ||
      (capacity === "Up to 75K" && supplier.capacityValue <= 75) ||
      (capacity === "75K–100K" && supplier.capacityValue > 75 && supplier.capacityValue <= 100) ||
      (capacity === "100K+" && supplier.capacityValue > 100);
    return matchesQuery && matchesCapability && matchesMarket && matchesCapacity;
  });
  const activeFilters = [
    capability !== "All capabilities",
    market !== "All markets",
    capacity !== "Any capacity"
  ].filter(Boolean).length;
  function clearFilters() {
    setQuery("");
    setCapability("All capabilities");
    setMarket("All markets");
    setCapacity("Any capacity");
  }
  if (selectedSupplier)
    return <SupplierProfile onBack={() => setSelectedSupplier(null)} supplier={selectedSupplier} />;
  return (
    <section className="tc-stack">
      <SectionHeading
        eyebrow="Business directory"
        title="Find the right manufacturing partner"
        copy="Compare specialist capabilities, export markets and monthly capacity from trusted Tirupur businesses."
      />
      <div className="tc-supplier-search">
        <div className="tc-filterbar">
          <SearchIcon size={18} />
          <input
            aria-label="Search suppliers"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by company, product, capability or market"
            type="search"
            value={query}
          />
          <button
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((current) => !current)}
            type="button"
          >
            {capability}
            {activeFilters > 0 && <strong>{activeFilters}</strong>}
          </button>
        </div>
        {filtersOpen && (
          <div className="tc-supplier-filters">
            <label>
              Capability
              <select onChange={(event) => setCapability(event.target.value)} value={capability}>
                {capabilityOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              Export market
              <select onChange={(event) => setMarket(event.target.value)} value={market}>
                {marketOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              Monthly capacity
              <select onChange={(event) => setCapacity(event.target.value)} value={capacity}>
                <option>Any capacity</option>
                <option>Up to 75K</option>
                <option>75K–100K</option>
                <option>100K+</option>
              </select>
            </label>
            <button className="tc-clear-filters" onClick={clearFilters} type="button">
              Clear all
            </button>
          </div>
        )}
      </div>
      <div className="tc-supplier-results">
        <p>
          <strong>{filtered.length}</strong> listed{" "}
          {filtered.length === 1 ? "supplier" : "suppliers"} found
        </p>
        {(query || activeFilters > 0) && (
          <button onClick={clearFilters} type="button">
            Reset search
          </button>
        )}
      </div>
      {filtered.length > 0 ? (
        <div className="tc-supplier-grid">
          {filtered.map((supplier) => (
            <SupplierCard
              key={supplier.name}
              onSelect={() => setSelectedSupplier(supplier)}
              {...supplier}
            />
          ))}
        </div>
      ) : (
        <div className="tc-empty tc-supplier-empty">
          <SearchIcon size={34} />
          <h3>No suppliers match these filters</h3>
          <p>Try another capability, market or broader search term.</p>
          <button className="tc-primary" onClick={clearFilters} type="button">
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
function Requirements() {
  const [formOpen, setFormOpen] = useState(false);
  const [items, setItems] = useState(requirements);
  const [selected, setSelected] = useState<(typeof requirements)[number] | null>(() => {
    const requested = new URLSearchParams(window.location.search).get("requirement");
    return requirements.find((item) => item.title === requested) ?? null;
  });
  if (formOpen)
    return (
      <RequirementUpsert
        onCancel={() => setFormOpen(false)}
        onSave={(item) => {
          setItems((current) => [item, ...current]);
          setFormOpen(false);
        }}
      />
    );
  if (selected)
    return (
      <RequirementDetail
        item={selected}
        onBack={() => setSelected(null)}
        onPostSimilar={() => {
          setSelected(null);
          setFormOpen(true);
        }}
      />
    );
  return (
    <section className="tc-stack">
      <div className="tc-heading-row">
        <SectionHeading
          eyebrow="Buyer requirements"
          title="Live sourcing opportunities"
          copy="Respond to qualified demand from buyers seeking Tirupur production partners."
        />
        <button className="tc-primary" onClick={() => setFormOpen(true)} type="button">
          Post requirement <ArrowRightIcon size={16} />
        </button>
      </div>
      <div className="tc-requirements">
        {items.map((item, index) => (
          <article className="tc-requirement" key={`${item.title}-${index}`}>
            <div>
              <span className="tc-live">Live opportunity</span>
              <h3>{item.title}</h3>
              <p>{item.buyer}</p>
            </div>
            <div className="tc-requirement-meta">
              <strong>{item.quantity}</strong>
              <span>
                <Clock3Icon size={14} /> {item.due}
              </span>
            </div>
            <div className="tc-tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <button className="tc-secondary" onClick={() => setSelected(item)} type="button">
              View requirement
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
function RequirementDetail({
  item,
  onBack,
  onPostSimilar
}: {
  item: (typeof requirements)[number];
  onBack: () => void;
  onPostSimilar: () => void;
}) {
  return (
    <section className="tc-stack tc-requirement-detail">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon /> Back to requirements
      </button>
      <header>
        <div>
          <span className="tc-live">Live buyer opportunity</span>
          <h2>{item.title}</h2>
          <p>{item.buyer} · Buyer profile information provided</p>
        </div>
        <strong>{item.quantity}</strong>
      </header>
      <div className="tc-requirement-detail-layout">
        <main>
          <section>
            <span>Requirement overview</span>
            <h3>Supplier-ready sourcing brief</h3>
            <p>
              The buyer is seeking a Tirupur manufacturing partner with proven capability for{" "}
              {item.title.toLowerCase()}. Suppliers should confirm available capacity, indicative
              pricing, sampling timelines and compliance coverage.
            </p>
            <div className="tc-company-capabilities">
              {item.tags.map((tag) => (
                <div key={tag}>
                  <CheckCircle2Icon />
                  <strong>{tag}</strong>
                  <small>Required capability or compliance</small>
                </div>
              ))}
            </div>
          </section>
          <section>
            <span>Response requirements</span>
            <h3>What suppliers should provide</h3>
            <ul>
              <li>Indicative unit price and commercial terms</li>
              <li>Sampling and bulk production lead time</li>
              <li>Available monthly production capacity</li>
              <li>Current certificates and relevant export experience</li>
            </ul>
          </section>
        </main>
        <aside>
          <section>
            <span>Opportunity details</span>
            <dl className="tc-company-facts">
              <div>
                <dt>Order quantity</dt>
                <dd>{item.quantity}</dd>
              </div>
              <div>
                <dt>Buyer</dt>
                <dd>{item.buyer}</dd>
              </div>
              <div>
                <dt>Quote window</dt>
                <dd>{item.due}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Open</dd>
              </div>
            </dl>
            <button
              className="tc-primary"
              onClick={() => window.location.assign("/app/connect/suppliers")}
              type="button"
            >
              Find matching suppliers <ArrowRightIcon />
            </button>
            <button className="tc-secondary" onClick={onPostSimilar} type="button">
              Post a similar requirement
            </button>
          </section>
        </aside>
      </div>
    </section>
  );
}
function RequirementUpsert({
  onCancel,
  onSave
}: {
  onCancel: () => void;
  onSave: (item: (typeof requirements)[number]) => void;
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    category: "",
    quantity: "",
    unit: "pieces",
    priceMin: "",
    priceMax: "",
    deliveryDate: "",
    destination: "",
    certifications: "",
    details: "",
    company: "",
    email: ""
  });
  function update(field: keyof typeof draft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }
    setSubmitted(true);
  }
  function save() {
    const tags = draft.certifications
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    onSave({
      title: draft.title,
      buyer: draft.company,
      quantity: `${draft.quantity} ${draft.unit}`,
      due: `Delivery by ${draft.deliveryDate}`,
      tags: tags.length > 0 ? tags : [draft.category]
    });
  }
  if (submitted)
    return (
      <section className="tc-stack tc-contact-upsert-page">
        <button className="tc-back-button" onClick={onCancel} type="button">
          <ChevronLeftIcon /> Back to requirements
        </button>
        <div className="tc-contact-success">
          <span>
            <CheckCircle2Icon />
          </span>
          <h2>Requirement ready to publish</h2>
          <p>Your sourcing brief for {draft.title} is complete.</p>
          <small>
            Published suppliers matching {draft.category} can discover and respond to it.
          </small>
          <button className="tc-primary" onClick={save} type="button">
            Publish requirement
          </button>
        </div>
      </section>
    );
  return (
    <section className="tc-stack tc-contact-upsert-page tc-requirement-upsert-page">
      <button
        className="tc-back-button"
        onClick={step === 1 ? onCancel : () => setStep((current) => current - 1)}
        type="button"
      >
        <ChevronLeftIcon /> {step === 1 ? "Back to requirements" : "Previous step"}
      </button>
      <SectionHeading
        eyebrow="Buyer requirement"
        title="Post a sourcing requirement"
        copy="Create a clear, supplier-ready brief to receive more relevant responses from Tirupur manufacturers."
      />
      <div className="tc-upsert-progress">
        <div>
          <strong>0{step}</strong>
          <span>of 03</span>
        </div>
        <ol>
          <li className={step >= 1 ? "active" : ""}>Product</li>
          <li className={step >= 2 ? "active" : ""}>Trade details</li>
          <li className={step >= 3 ? "active" : ""}>Review</li>
        </ol>
      </div>
      <form className="tc-contact-upsert tc-requirement-upsert" onSubmit={submit}>
        <header>
          <span>
            {step === 1
              ? "Product requirement"
              : step === 2
                ? "Commercial and delivery details"
                : "Review your sourcing brief"}
          </span>
          <h3>
            {step === 1
              ? "What do you need manufactured?"
              : step === 2
                ? "Define the buying conditions"
                : "Confirm before publishing"}
          </h3>
          <p>
            {step === 1
              ? "Give suppliers enough detail to quickly assess capability."
              : step === 2
                ? "Clear targets improve the quality and speed of quotations."
                : "Check the essential information that matched suppliers will receive."}
          </p>
        </header>
        {step === 1 && (
          <div className="tc-contact-fields">
            <label className="tc-contact-wide">
              Requirement title
              <input
                onChange={(event) => update("title", event.target.value)}
                placeholder="e.g. 240 GSM oversized organic cotton T-shirts"
                required
                value={draft.title}
              />
            </label>
            <label>
              Product category
              <select
                onChange={(event) => update("category", event.target.value)}
                required
                value={draft.category}
              >
                <option disabled value="">
                  Select category
                </option>
                {categories.map((category) => (
                  <option key={category.name}>{category.name}</option>
                ))}
              </select>
            </label>
            <label>
              Quantity
              <div className="tc-quantity-field">
                <input
                  min="1"
                  onChange={(event) => update("quantity", event.target.value)}
                  placeholder="e.g. 18000"
                  required
                  type="number"
                  value={draft.quantity}
                />
                <select onChange={(event) => update("unit", event.target.value)} value={draft.unit}>
                  <option>pieces</option>
                  <option>sets</option>
                  <option>kilograms</option>
                  <option>metres</option>
                </select>
              </div>
            </label>
            <label className="tc-contact-wide">
              Product specifications
              <textarea
                onChange={(event) => update("details", event.target.value)}
                placeholder="Fabric composition, GSM, construction, colourways, size range, printing, embroidery and packaging"
                required
                rows={6}
                value={draft.details}
              />
            </label>
            <label className="tc-contact-wide">
              Reference or tech-pack attachment
              <input accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png" type="file" />
              <span className="tc-file-help">PDF, Office document or image · maximum 10 MB</span>
            </label>
          </div>
        )}
        {step === 2 && (
          <div className="tc-contact-fields">
            <label>
              Target price from (₹)
              <input
                min="0"
                onChange={(event) => update("priceMin", event.target.value)}
                placeholder="Optional"
                step="0.01"
                type="number"
                value={draft.priceMin}
              />
            </label>
            <label>
              Target price to (₹)
              <input
                min="0"
                onChange={(event) => update("priceMax", event.target.value)}
                placeholder="Optional"
                step="0.01"
                type="number"
                value={draft.priceMax}
              />
            </label>
            <label>
              Required delivery date
              <input
                onChange={(event) => update("deliveryDate", event.target.value)}
                required
                type="date"
                value={draft.deliveryDate}
              />
            </label>
            <label>
              Delivery destination
              <input
                onChange={(event) => update("destination", event.target.value)}
                placeholder="City and country"
                required
                value={draft.destination}
              />
            </label>
            <label className="tc-contact-wide">
              Required certifications
              <input
                onChange={(event) => update("certifications", event.target.value)}
                placeholder="e.g. GOTS, OEKO-TEX, SEDEX (separate with commas)"
                value={draft.certifications}
              />
            </label>
            <label>
              Buyer company
              <input
                onChange={(event) => update("company", event.target.value)}
                placeholder="Your company name"
                required
                value={draft.company}
              />
            </label>
            <label>
              Business email
              <input
                onChange={(event) => update("email", event.target.value)}
                placeholder="name@company.com"
                required
                type="email"
                value={draft.email}
              />
            </label>
          </div>
        )}
        {step === 3 && (
          <div className="tc-requirement-review">
            <div>
              <span>Product</span>
              <strong>{draft.title}</strong>
              <small>{draft.category}</small>
            </div>
            <div>
              <span>Order volume</span>
              <strong>
                {draft.quantity} {draft.unit}
              </strong>
              <small>
                {draft.priceMin || draft.priceMax
                  ? `Target ₹${draft.priceMin || "—"} – ₹${draft.priceMax || "—"}`
                  : "Open to supplier pricing"}
              </small>
            </div>
            <div>
              <span>Delivery</span>
              <strong>{draft.destination}</strong>
              <small>Required by {draft.deliveryDate}</small>
            </div>
            <div>
              <span>Compliance</span>
              <strong>{draft.certifications || "No mandatory certificates"}</strong>
              <small>Shared with matched suppliers</small>
            </div>
            <div className="wide">
              <span>Specifications</span>
              <p>{draft.details}</p>
            </div>
          </div>
        )}
        <footer>
          <button
            className="tc-secondary"
            onClick={step === 1 ? onCancel : () => setStep((current) => current - 1)}
            type="button"
          >
            {step === 1 ? "Cancel" : "Back"}
          </button>
          <button className="tc-primary" type="submit">
            {step === 3 ? "Review & continue" : "Continue"} <ArrowRightIcon />
          </button>
        </footer>
      </form>
    </section>
  );
}
function Orders() {
  return (
    <section className="tc-stack">
      <SectionHeading
        eyebrow="Trade workspace"
        title="Orders in progress"
        copy="A shared view of samples, production, quality checks and dispatch milestones."
      />
      <div className="tc-order-summary">
        <Metric icon={BoxesIcon} value="12" label="Active orders" />
        <Metric icon={Clock3Icon} value="4" label="Awaiting approval" />
        <Metric icon={PackageCheckIcon} value="6" label="In production" />
        <Metric icon={CheckCircle2Icon} value="2" label="Ready to dispatch" />
      </div>
      <div className="tc-empty">
        <PackageCheckIcon size={34} />
        <h3>Your order workspace is ready</h3>
        <p>Accepted quotes will appear here with milestones, documents and buyer–seller updates.</p>
        <button
          className="tc-primary"
          onClick={() => window.location.assign("/app/connect/requirements")}
          type="button"
        >
          Browse requirements
        </button>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <header className="tc-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </header>
  );
}
function Metric({
  icon: Icon,
  value,
  label
}: {
  icon: typeof Building2Icon;
  value: string;
  label: string;
}) {
  return (
    <div className="tc-metric">
      <span>
        <Icon size={20} />
      </span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
function CategoryCard({
  name,
  detail,
  count,
  image,
  suspended,
  onSelect,
  onEdit,
  onSuspend,
  onDelete
}: Category & {
  onSelect?: () => void;
  onEdit?: () => void;
  onSuspend?: () => void;
  onDelete?: () => void;
}) {
  const content = (
    <>
      <span className="tc-category-image">
        <img alt={`${name} category`} decoding="async" loading="lazy" src={image} />
      </span>
      <div>
        <h3>
          {name}
          {suspended && <span className="tc-category-status">Suspended</span>}
        </h3>
        <p>{detail}</p>
        <small>{count}</small>
      </div>
      <ArrowRightIcon size={18} />
    </>
  );
  return onSelect ? (
    <article className={`tc-category tc-category-manage${suspended ? " is-suspended" : ""}`}>
      <button className="tc-category-open" onClick={onSelect} type="button">
        {content}
      </button>
      {onEdit && (
        <details className="tc-category-menu">
          <summary aria-label={`Actions for ${name}`}>
            <EllipsisVerticalIcon />
          </summary>
          <div>
            <button onClick={onEdit} type="button">
              <PencilIcon /> Edit category
            </button>
            {onSuspend && (
              <button onClick={onSuspend} type="button">
                <CircleOffIcon /> {suspended ? "Reactivate" : "Suspend"}
              </button>
            )}
            {onDelete && (
              <button className="danger" onClick={onDelete} type="button">
                <Trash2Icon /> Force delete
              </button>
            )}
          </div>
        </details>
      )}
    </article>
  ) : (
    <article className="tc-category">{content}</article>
  );
}
function SubcategoryCard({
  item,
  image,
  onSelect,
  onEdit,
  onSuspend,
  onDelete
}: {
  item: Subcategory;
  image: string;
  onSelect: () => void;
  onEdit: () => void;
  onSuspend: () => void;
  onDelete: () => void;
}) {
  return (
    <article
      aria-label={`View products in ${item.name}`}
      className={`tc-subcategory-card tc-whole-card-link${item.suspended ? " is-suspended" : ""}`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      role="link"
      tabIndex={0}
    >
      <div>
        <img alt={`${item.name} collection`} decoding="async" loading="lazy" src={image} />
      </div>
      <span>Subcategory</span>
      <h3>
        {item.name}
        {item.suspended && <span className="tc-category-status">Suspended</span>}
      </h3>
      <p>{item.detail}</p>
      <footer>
        <small>{item.count}</small>
        <span className="tc-card-actions">
          <ArrowRightIcon />
          <details
            className="tc-subcategory-menu"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            <summary aria-label={`Actions for ${item.name}`}>
              <EllipsisVerticalIcon />
            </summary>
            <div>
              <button onClick={onEdit} type="button">
                <PencilIcon /> Edit subcategory
              </button>
              <button onClick={onSuspend} type="button">
                <CircleOffIcon /> {item.suspended ? "Reactivate" : "Suspend"}
              </button>
              <button className="danger" onClick={onDelete} type="button">
                <Trash2Icon /> Force delete
              </button>
            </div>
          </details>
        </span>
      </footer>
    </article>
  );
}
function CategoryUpsertForm({
  category,
  onCancel,
  onSave
}: {
  category: Category | null;
  onCancel: () => void;
  onSave: (category: Omit<Category, "subcategories">) => void;
}) {
  const [name, setName] = useState(category?.name ?? "");
  const [detail, setDetail] = useState(category?.detail ?? "");
  const [count, setCount] = useState(category?.count ?? "");
  const image = category?.image ?? "";
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(category?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploading(true);
    setError("");
    try {
      let imagePath = image;
      if (file) {
        const dataUrl = await readFileAsDataUrl(file);
        const uploaded = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "categories",
          dataUrl,
          fileName: file.name
        });
        imagePath = uploaded.path;
      }
      if (!imagePath) throw new Error("Select a category image.");
      onSave({ name: name.trim(), detail: detail.trim(), count: count.trim(), image: imagePath });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }
  return (
    <form className="tc-category-upsert" onSubmit={(event) => void submit(event)}>
      <div className="tc-category-preview">
        <img
          alt="Category preview"
          src={preview || image || "/images/categories/tshirts-polos.jpg"}
        />
      </div>
      <label>
        Category name
        <input
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Fashion knitwear"
          required
          value={name}
        />
      </label>
      <label>
        Description
        <input
          onChange={(event) => setDetail(event.target.value)}
          placeholder="Short capability description"
          required
          value={detail}
        />
      </label>
      <label>
        Product count
        <input
          onChange={(event) => setCount(event.target.value)}
          placeholder="e.g. 250+ products"
          required
          value={count}
        />
      </label>
      <label>
        Category image
        <input
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            setError("");
            if (selected) {
              if (selected.size > 5_000_000) {
                setFile(null);
                setError("Category images must be 5 MB or smaller.");
                return;
              }
              const reader = new FileReader();
              reader.onload = () =>
                setPreview(typeof reader.result === "string" ? reader.result : "");
              reader.readAsDataURL(selected);
            }
          }}
          required={!category}
          type="file"
        />
        <span className="tc-file-help">JPEG, PNG or WebP · maximum 5 MB</span>
      </label>
      {error && (
        <p className="tc-upload-error" role="alert">
          {error}
        </p>
      )}
      <footer>
        <button className="tc-secondary" disabled={uploading} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={uploading} type="submit">
          {uploading ? "Uploading…" : category ? "Update category" : "Add category"}
        </button>
      </footer>
    </form>
  );
}
function SubcategoryUpsertForm({
  subcategory,
  fallbackImage,
  onCancel,
  onSave
}: {
  subcategory: Subcategory | null;
  fallbackImage: string;
  onCancel: () => void;
  onSave: (subcategory: Subcategory) => void;
}) {
  const [name, setName] = useState(subcategory?.name ?? "");
  const [detail, setDetail] = useState(subcategory?.detail ?? "");
  const [count, setCount] = useState(subcategory?.count ?? "");
  const existingImage = subcategory?.image ?? "";
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(existingImage || fallbackImage);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploading(true);
    setError("");
    try {
      let imagePath = existingImage;
      if (file) {
        const dataUrl = await readFileAsDataUrl(file);
        const uploaded = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "subcategories",
          dataUrl,
          fileName: file.name
        });
        imagePath = uploaded.path;
      }
      if (!imagePath && !subcategory) throw new Error("Select a subcategory image.");
      onSave({
        name: name.trim(),
        detail: detail.trim(),
        count: count.trim(),
        image: imagePath || fallbackImage
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }
  return (
    <form className="tc-category-upsert" onSubmit={(event) => void submit(event)}>
      <div className="tc-category-preview">
        <img alt="Subcategory preview" src={preview} />
      </div>
      <label>
        Subcategory name
        <input
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Premium polo shirts"
          required
          value={name}
        />
      </label>
      <label>
        Description
        <input
          onChange={(event) => setDetail(event.target.value)}
          placeholder="Short product-group description"
          required
          value={detail}
        />
      </label>
      <label>
        Product count
        <input
          onChange={(event) => setCount(event.target.value)}
          placeholder="e.g. 80 products"
          required
          value={count}
        />
      </label>
      <label>
        Subcategory image
        <input
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            setError("");
            if (selected) {
              if (selected.size > 5_000_000) {
                setFile(null);
                setError("Subcategory images must be 5 MB or smaller.");
                return;
              }
              const reader = new FileReader();
              reader.onload = () =>
                setPreview(typeof reader.result === "string" ? reader.result : preview);
              reader.readAsDataURL(selected);
            }
          }}
          required={!subcategory}
          type="file"
        />
        <span className="tc-file-help">JPEG, PNG or WebP · maximum 5 MB</span>
      </label>
      {error && (
        <p className="tc-upload-error" role="alert">
          {error}
        </p>
      )}
      <footer>
        <button className="tc-secondary" disabled={uploading} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={uploading} type="submit">
          {uploading ? "Uploading…" : subcategory ? "Update subcategory" : "Add subcategory"}
        </button>
      </footer>
    </form>
  );
}
function ProductUpsertForm({
  product,
  fallbackImage,
  onCancel,
  onSave
}: {
  product: Product | null;
  fallbackImage: string;
  onCancel: () => void;
  onSave: (product: Product) => void;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [detail, setDetail] = useState(product?.detail ?? "");
  const [priceMin, setPriceMin] = useState(product?.priceMin.toString() ?? "");
  const [priceMax, setPriceMax] = useState(product?.priceMax.toString() ?? "");
  const [moq, setMoq] = useState(product?.moq ?? "");
  const existingImage = product?.image ?? "";
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(existingImage || fallbackImage);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploading(true);
    setError("");
    try {
      const minimum = Number(priceMin),
        maximum = Number(priceMax);
      if (
        !Number.isFinite(minimum) ||
        !Number.isFinite(maximum) ||
        minimum < 0 ||
        maximum < minimum
      )
        throw new Error("Enter a valid price range.");
      let imagePath = existingImage;
      if (file) {
        const dataUrl = await readFileAsDataUrl(file);
        const uploaded = await apiPost<{ path: string }>("/backoffice/catalog/media", {
          collection: "products",
          dataUrl,
          fileName: file.name
        });
        imagePath = uploaded.path;
      }
      if (!imagePath && !product) throw new Error("Select a product image.");
      onSave({
        name: name.trim(),
        detail: detail.trim(),
        priceMin: minimum,
        priceMax: maximum,
        moq: moq.trim(),
        image: imagePath || fallbackImage
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Product upload failed.");
    } finally {
      setUploading(false);
    }
  }
  return (
    <form className="tc-category-upsert tc-product-upsert" onSubmit={(event) => void submit(event)}>
      <div className="tc-category-preview">
        <img alt="Product preview" src={preview} />
      </div>
      <label>
        Product name
        <input
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. 240 GSM oversized tee"
          required
          value={name}
        />
      </label>
      <label>
        Description
        <input
          onChange={(event) => setDetail(event.target.value)}
          placeholder="Fabric, construction and finish"
          required
          value={detail}
        />
      </label>
      <label>
        Minimum price (₹)
        <input
          min="0"
          onChange={(event) => setPriceMin(event.target.value)}
          required
          step="0.01"
          type="number"
          value={priceMin}
        />
      </label>
      <label>
        Maximum price (₹)
        <input
          min="0"
          onChange={(event) => setPriceMax(event.target.value)}
          required
          step="0.01"
          type="number"
          value={priceMax}
        />
      </label>
      <label>
        Minimum order quantity
        <input
          onChange={(event) => setMoq(event.target.value)}
          placeholder="e.g. 500 pieces"
          required
          value={moq}
        />
      </label>
      <label>
        Product image
        <input
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            setError("");
            if (selected) {
              if (selected.size > 5_000_000) {
                setFile(null);
                setError("Product images must be 5 MB or smaller.");
                return;
              }
              const reader = new FileReader();
              reader.onload = () =>
                setPreview(typeof reader.result === "string" ? reader.result : preview);
              reader.readAsDataURL(selected);
            }
          }}
          required={!product}
          type="file"
        />
        <span className="tc-file-help">JPEG, PNG or WebP · maximum 5 MB</span>
      </label>
      {error && (
        <p className="tc-upload-error" role="alert">
          {error}
        </p>
      )}
      <footer>
        <button className="tc-secondary" disabled={uploading} onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="tc-primary" disabled={uploading} type="submit">
          {uploading ? "Uploading…" : product ? "Update product" : "Add product"}
        </button>
      </footer>
    </form>
  );
}
function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read the selected image."));
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Unable to read the selected image."));
    reader.readAsDataURL(file);
  });
}
function seedProducts(subcategory: Subcategory, image: string): Product[] {
  return [
    {
      name: `Premium ${subcategory.name}`,
      detail: "Export-ready knitted construction with custom colour and branding options.",
      priceMin: 185,
      priceMax: 260,
      moq: "500 pieces",
      image
    },
    {
      name: `Organic ${subcategory.name}`,
      detail: "Certified organic cotton programme for responsible private-label collections.",
      priceMin: 220,
      priceMax: 310,
      moq: "750 pieces",
      image
    },
    {
      name: `Performance ${subcategory.name}`,
      detail: "Technical knit option engineered for comfort, durability and repeat orders.",
      priceMin: 245,
      priceMax: 360,
      moq: "600 pieces",
      image
    }
  ];
}
function ProductCard({
  item,
  onSelect,
  onEdit,
  onSuspend,
  onDelete
}: {
  item: Product;
  onSelect: () => void;
  onEdit: () => void;
  onSuspend: () => void;
  onDelete: () => void;
}) {
  return (
    <article
      aria-label={`Open ${item.name}`}
      className={`tc-product-card tc-whole-card-link${item.suspended ? " is-suspended" : ""}`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      role="link"
      tabIndex={0}
    >
      <div>
        <img alt={item.name} decoding="async" loading="lazy" src={item.image} />
      </div>
      <span>Wholesale product</span>
      <h3>
        {item.name}
        {item.suspended && <span className="tc-category-status">Suspended</span>}
      </h3>
      <p>{item.detail}</p>
      <dl>
        <div>
          <dt>Price range</dt>
          <dd>
            ₹{item.priceMin.toLocaleString()} – ₹{item.priceMax.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt>MOQ</dt>
          <dd>{item.moq}</dd>
        </div>
      </dl>
      <footer>
        <span className="tc-card-link-label">
          View product <ArrowRightIcon />
        </span>
        <details
          className="tc-subcategory-menu"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <summary aria-label={`Actions for ${item.name}`}>
            <EllipsisVerticalIcon />
          </summary>
          <div>
            <button onClick={onEdit} type="button">
              <PencilIcon /> Edit product
            </button>
            <button onClick={onSuspend} type="button">
              <CircleOffIcon /> {item.suspended ? "Reactivate" : "Suspend"}
            </button>
            <button className="danger" onClick={onDelete} type="button">
              <Trash2Icon /> Force delete
            </button>
          </div>
        </details>
      </footer>
    </article>
  );
}
function SupplierCard({
  name,
  specialty,
  market,
  capacity,
  since,
  capabilities,
  onSelect
}: (typeof suppliers)[number] & { onSelect?: () => void }) {
  return (
    <article className="tc-supplier">
      <div className="tc-supplier-top">
        <span className="tc-avatar">
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <span className="tc-verified">
          <BadgeCheckIcon size={14} /> Profile listed
        </span>
      </div>
      <h3>{name}</h3>
      <p>{specialty}</p>
      <div className="tc-supplier-capabilities">
        {capabilities.slice(0, 2).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <dl>
        <div>
          <dt>Exports to</dt>
          <dd>{market}</dd>
        </div>
        <div>
          <dt>Capacity</dt>
          <dd>{capacity}</dd>
        </div>
        <div>
          <dt>Established</dt>
          <dd>{since}</dd>
        </div>
      </dl>
      <button className="tc-secondary" onClick={onSelect} type="button">
        View company <ArrowRightIcon size={15} />
      </button>
    </article>
  );
}
function SupplierProfile({
  supplier,
  onBack
}: {
  supplier: (typeof suppliers)[number];
  onBack: () => void;
}) {
  const [contactForm, setContactForm] = useState<"enquiry" | "callback" | null>(null);
  const initials = supplier.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  if (contactForm)
    return (
      <CompanyContactUpsert
        mode={contactForm}
        onBack={() => setContactForm(null)}
        supplier={supplier}
      />
    );
  return (
    <section className="tc-stack tc-supplier-profile">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon /> Back to suppliers
      </button>
      <header className="tc-company-header">
        <div className="tc-company-identity">
          <span className="tc-company-logo">{initials}</span>
          <div>
            <span className="tc-verified">
              <BadgeCheckIcon size={14} /> Profile information
            </span>
            <h2>{supplier.name}</h2>
            <p>{supplier.specialty}</p>
            <small>Tirupur, Tamil Nadu, India · Established {supplier.since}</small>
          </div>
        </div>
        <div className="tc-company-actions">
          <button className="tc-secondary" onClick={() => setContactForm("callback")} type="button">
            Request callback
          </button>
          <button className="tc-primary" onClick={() => setContactForm("enquiry")} type="button">
            Send enquiry <ArrowRightIcon />
          </button>
        </div>
      </header>
      <div className="tc-company-metrics">
        <Metric icon={FactoryIcon} label="Monthly capacity" value={supplier.capacity} />
        <Metric icon={BoxesIcon} label="Minimum order" value={supplier.moq} />
        <Metric icon={Clock3Icon} label="Typical lead time" value={supplier.leadTime} />
        <Metric icon={ShieldCheckIcon} label="Verification" value="Approved" />
      </div>
      <div className="tc-company-layout">
        <main>
          <section className="tc-company-panel">
            <span>Company overview</span>
            <h3>Export-ready knitwear manufacturing</h3>
            <p>
              {supplier.name} is a listed Tirupur production business specialising in{" "}
              {supplier.specialty.toLowerCase()}. The company supports private-label development,
              sampling, bulk manufacturing, quality control and export documentation for
              international buyers.
            </p>
          </section>
          <section className="tc-company-panel">
            <span>Manufacturing capabilities</span>
            <h3>Products and services</h3>
            <div className="tc-company-capabilities">
              {supplier.capabilities.map((capability) => (
                <div key={capability}>
                  <CheckCircle2Icon />
                  <strong>{capability}</strong>
                  <small>Sampling and bulk production available</small>
                </div>
              ))}
            </div>
          </section>
        </main>
        <aside>
          <section className="tc-company-panel">
            <span>Buyer essentials</span>
            <dl className="tc-company-facts">
              <div>
                <dt>Minimum order</dt>
                <dd>{supplier.moq}</dd>
              </div>
              <div>
                <dt>Lead time</dt>
                <dd>{supplier.leadTime}</dd>
              </div>
              <div>
                <dt>Export markets</dt>
                <dd>{supplier.market}</dd>
              </div>
              <div>
                <dt>Monthly capacity</dt>
                <dd>{supplier.capacity}</dd>
              </div>
            </dl>
          </section>
          <section className="tc-company-panel">
            <span>Certifications</span>
            <div className="tc-company-certifications">
              {supplier.certifications.map((certificate) => (
                <span key={certificate}>
                  <BadgeCheckIcon />
                  {certificate}
                </span>
              ))}
            </div>
            <p className="tc-company-note">
              <ShieldCheckIcon /> Documents are available from the business. Buyers can request
              current certificates during enquiry.
            </p>
          </section>
        </aside>
      </div>
    </section>
  );
}

function CompanyContactUpsert({
  supplier,
  mode,
  onBack
}: {
  supplier: (typeof suppliers)[number];
  mode: "enquiry" | "callback";
  onBack: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const isEnquiry = mode === "enquiry";
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  if (submitted)
    return (
      <section className="tc-stack tc-contact-upsert-page">
        <button className="tc-back-button" onClick={onBack} type="button">
          <ChevronLeftIcon /> Back to company profile
        </button>
        <div className="tc-contact-success">
          <span>
            <CheckCircle2Icon />
          </span>
          <h2>{isEnquiry ? "Enquiry sent successfully" : "Callback requested"}</h2>
          <p>
            {isEnquiry
              ? `${supplier.name} has received your sourcing requirement.`
              : `The ${supplier.name} team will contact you during your preferred time.`}
          </p>
          <small>Updates and replies will appear in your Tirupur Connect workspace.</small>
          <button className="tc-primary" onClick={onBack} type="button">
            Return to company
          </button>
        </div>
      </section>
    );
  return (
    <section className="tc-stack tc-contact-upsert-page">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon /> Back to company profile
      </button>
      <SectionHeading
        eyebrow={isEnquiry ? "Buyer enquiry" : "Callback request"}
        title={isEnquiry ? `Send an enquiry to ${supplier.name}` : `Talk with ${supplier.name}`}
        copy={
          isEnquiry
            ? "Share enough information for the manufacturer to confirm capability, capacity and next steps."
            : "Provide your contact details and a convenient time for the manufacturer to call."
        }
      />
      <form className="tc-contact-upsert" onSubmit={submit}>
        <div className="tc-contact-company">
          <span className="tc-company-logo">
            {supplier.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </span>
          <div>
            <small>Manufacturer profile</small>
            <strong>{supplier.name}</strong>
            <p>{supplier.specialty}</p>
          </div>
        </div>
        <div className="tc-contact-fields">
          <label>
            Full name
            <input autoComplete="name" name="name" placeholder="Your full name" required />
          </label>
          <label>
            Business email
            <input
              autoComplete="email"
              name="email"
              placeholder="name@company.com"
              required
              type="email"
            />
          </label>
          <label>
            Company name
            <input autoComplete="organization" name="company" placeholder="Your company" required />
          </label>
          <label>
            Phone number
            <input
              autoComplete="tel"
              name="phone"
              placeholder="Country code and number"
              required
              type="tel"
            />
          </label>
          {isEnquiry ? (
            <>
              <label>
                Product requirement
                <select defaultValue="" name="capability" required>
                  <option disabled value="">
                    Select a product capability
                  </option>
                  {supplier.capabilities.map((capability) => (
                    <option key={capability}>{capability}</option>
                  ))}
                  <option>Other knitted garment</option>
                </select>
              </label>
              <label>
                Required quantity
                <input min="1" name="quantity" placeholder="e.g. 5,000 pieces" required />
              </label>
              <label>
                Target delivery date
                <input name="deliveryDate" required type="date" />
              </label>
              <label>
                Target market
                <input name="targetMarket" placeholder="e.g. UK, Germany or UAE" required />
              </label>
              <label className="tc-contact-wide">
                Requirement details
                <textarea
                  name="details"
                  placeholder="Fabric, GSM, colours, sizes, certifications, target price and packaging expectations"
                  required
                  rows={5}
                />
              </label>
            </>
          ) : (
            <>
              <label>
                Preferred date
                <input name="callbackDate" required type="date" />
              </label>
              <label>
                Preferred time
                <select defaultValue="" name="callbackTime" required>
                  <option disabled value="">
                    Choose a time window
                  </option>
                  <option>09:00–12:00 IST</option>
                  <option>12:00–15:00 IST</option>
                  <option>15:00–18:00 IST</option>
                </select>
              </label>
              <label className="tc-contact-wide">
                What would you like to discuss?
                <textarea
                  name="notes"
                  placeholder="Briefly describe your product or sourcing need"
                  required
                  rows={4}
                />
              </label>
            </>
          )}
        </div>
        <label className="tc-contact-consent">
          <input required type="checkbox" /> I agree to share these details with {supplier.name} for
          this business request.
        </label>
        <footer>
          <button className="tc-secondary" onClick={onBack} type="button">
            Cancel
          </button>
          <button className="tc-primary" type="submit">
            {isEnquiry ? "Send enquiry" : "Request callback"} <ArrowRightIcon />
          </button>
        </footer>
      </form>
    </section>
  );
}
