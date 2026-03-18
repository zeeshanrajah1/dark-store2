import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  ShieldCheck,
  LayoutDashboard,
  Star,
  Gamepad2,
  MessageSquare,
  Package,
  CreditCard,
  Zap,
  Headphones,
  CheckCircle2,
  Settings,
  Globe,
  Filter,
  ChevronRight,
  Store,
  Lock,
  Mail,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const siteConfig = {
  brand: {
    name: "DARK STORE",
    tag: "Premium Digital Marketplace",
    description:
      "Modern storefront for digital products, gaming items, community services, and online tools. Built with editable sections so you can manage everything easily.",
    supportEmail: "support@darkstore.com",
    whatsapp: "+92 300 0000000",
    currency: "$",
  },
  announcement: "Instant delivery • Trusted sellers • Secure payments • 24/7 support",
  hero: {
    badge: "All-in-One Digital Store",
    title: "Sell digital products with a powerful dark premium storefront.",
    subtitle:
      "Designed for digital catalogs like software licenses, game items, subscriptions, community services, top-ups, and online tools — with simple config editing at the top of the file.",
    primaryCta: "Browse Catalog",
    secondaryCta: "Open Dashboard",
  },
  categories: [
    {
      id: "subscriptions",
      name: "Subscriptions",
      icon: "Package",
      color: "from-fuchsia-500/20 to-violet-500/20",
      description: "Streaming, productivity, SaaS, and premium plans.",
    },
    {
      id: "gaming",
      name: "Gaming",
      icon: "Gamepad2",
      color: "from-cyan-500/20 to-blue-500/20",
      description: "Top-ups, boosts, bundles, and gaming services.",
    },
    {
      id: "community",
      name: "Community",
      icon: "MessageSquare",
      color: "from-emerald-500/20 to-lime-500/20",
      description: "Server setup, roles, boosts, bots, and community add-ons.",
    },
    {
      id: "tools",
      name: "Tools",
      icon: "Zap",
      color: "from-orange-500/20 to-red-500/20",
      description: "Automation tools, assets, utilities, and templates.",
    },
  ],
  products: [
    {
      id: 1,
      category: "subscriptions",
      title: "Canva Pro Access",
      price: 12,
      oldPrice: 18,
      stock: "In Stock",
      rating: 4.9,
      featured: true,
      type: "Instant Delivery",
      description: "Creative premium plan with quick fulfillment.",
    },
    {
      id: 2,
      category: "subscriptions",
      title: "CapCut Pro Package",
      price: 10,
      oldPrice: 15,
      stock: "Hot",
      rating: 4.8,
      featured: true,
      type: "Digital Access",
      description: "Video editing premium tools for creators.",
    },
    {
      id: 3,
      category: "gaming",
      title: "Game Pass Bundle",
      price: 14,
      oldPrice: 20,
      stock: "Limited",
      rating: 4.7,
      featured: true,
      type: "Top-Up / Bundle",
      description: "Popular gaming bundle for instant activation.",
    },
    {
      id: 4,
      category: "gaming",
      title: "Premium Key Collection",
      price: 9,
      oldPrice: 12,
      stock: "In Stock",
      rating: 4.6,
      featured: false,
      type: "License Key",
      description: "License and digital unlock package.",
    },
    {
      id: 5,
      category: "community",
      title: "Discord Nitro Service",
      price: 8,
      oldPrice: 11,
      stock: "Popular",
      rating: 4.9,
      featured: true,
      type: "Community Upgrade",
      description: "Boost your community experience with a premium offer.",
    },
    {
      id: 6,
      category: "community",
      title: "Server Setup Pack",
      price: 25,
      oldPrice: 35,
      stock: "Custom",
      rating: 4.8,
      featured: false,
      type: "Done-For-You",
      description: "Roles, channels, bots, tickets, and polished setup.",
    },
    {
      id: 7,
      category: "tools",
      title: "Automation Toolkit",
      price: 19,
      oldPrice: 29,
      stock: "In Stock",
      rating: 4.7,
      featured: true,
      type: "Download",
      description: "Useful digital toolkit for online operations.",
    },
    {
      id: 8,
      category: "tools",
      title: "Design Asset Vault",
      price: 17,
      oldPrice: 24,
      stock: "New",
      rating: 4.8,
      featured: false,
      type: "Digital Pack",
      description: "Graphics, banners, icons, and promotional assets.",
    },
  ],
  stats: [
    { label: "Products Listed", value: "250+" },
    { label: "Active Customers", value: "8.4K" },
    { label: "Daily Orders", value: "300+" },
    { label: "Avg. Fulfillment", value: "5 min" },
  ],
  features: [
    {
      title: "Easy Config",
      description: "Edit products, categories, branding, pricing, and banners from one config object.",
      icon: Settings,
    },
    {
      title: "Premium UI",
      description: "Dark glassmorphism design with strong conversion sections and modern layouts.",
      icon: Globe,
    },
    {
      title: "Trust Elements",
      description: "Ratings, badges, FAQs, policies, and feature blocks built in.",
      icon: ShieldCheck,
    },
    {
      title: "Store Dashboard",
      description: "Includes visual admin-style cards so you can expand into a full panel later.",
      icon: LayoutDashboard,
    },
  ],
  faq: [
    {
      q: "How do I change products?",
      a: "Go to the products array in the config at the top of the file. Change title, price, category, stock, rating, and description. The UI updates automatically.",
    },
    {
      q: "Can I add payment gateway later?",
      a: "Yes. This frontend is ready to connect with Stripe, Lemon Squeezy, Binance Pay, or manual payment flows later.",
    },
    {
      q: "Can this become a real admin panel?",
      a: "Yes. You can later connect the config to a CMS, Supabase, Firebase, or a custom backend for full product management.",
    },
    {
      q: "What type of items is this suitable for?",
      a: "Use it for legal digital products and services you are authorized to sell, such as licenses, subscriptions, digital assets, game top-ups, and community services.",
    },
  ],
  policies: [
    "Only list digital goods or services you are authorized to sell.",
    "Do not use the store for stolen, hacked, unauthorized, or policy-violating accounts.",
    "Always show clear refund, delivery, and support terms.",
  ],
};

const iconMap = {
  Package,
  Gamepad2,
  MessageSquare,
  Zap,
};

function formatPrice(value, currency) {
  return `${currency}${value}`;
}

export default function DarkStoreMarketplace() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => {
    return siteConfig.products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const keyword = search.toLowerCase();
      const matchesSearch =
        product.title.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.type.toLowerCase().includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const featuredProducts = siteConfig.products.filter((item) => item.featured);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#07070b] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.15),transparent_30%),radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_30%),linear-gradient(to_bottom,#07070b,#0b1020,#07070b)]" />
      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-violet-400/30 bg-violet-500/20 p-2">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-white/60">{siteConfig.brand.tag}</p>
                <h1 className="text-lg font-semibold tracking-wide">{siteConfig.brand.name}</h1>
              </div>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <Badge className="border-white/10 bg-white/5 text-white hover:bg-white/10">{siteConfig.announcement}</Badge>
              <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
                Support
              </Button>
              <Sheet>
                <SheetTrigger asChild>
                  <Button className="rounded-2xl bg-violet-600 hover:bg-violet-500">
                    <ShoppingCart className="mr-2 h-4 w-4" /> Cart ({cart.length})
                  </Button>
                </SheetTrigger>
                <SheetContent className="border-white/10 bg-[#0a0d18] text-white">
                  <SheetHeader>
                    <SheetTitle className="text-white">Your Cart</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-3">
                    {cart.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-white/60">
                        Cart is empty.
                      </div>
                    ) : (
                      cart.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-medium">{item.title}</p>
                              <p className="text-sm text-white/60">{item.type}</p>
                            </div>
                            <p className="font-semibold">{formatPrice(item.price, siteConfig.brand.currency)}</p>
                          </div>
                        </div>
                      ))
                    )}
                    <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Total</span>
                        <span className="text-lg font-semibold">{formatPrice(cartTotal, siteConfig.brand.currency)}</span>
                      </div>
                      <Button className="mt-4 w-full rounded-2xl bg-violet-600 hover:bg-violet-500">Checkout</Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>

        <main>
          <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Badge className="mb-4 rounded-full border-violet-400/20 bg-violet-500/10 px-4 py-1 text-violet-200 hover:bg-violet-500/10">
                  {siteConfig.hero.badge}
                </Badge>
                <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                  {siteConfig.hero.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
                  {siteConfig.hero.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-violet-600 px-6 py-6 text-base hover:bg-violet-500">
                    {siteConfig.hero.primaryCta}
                  </Button>
                  <Button variant="outline" className="rounded-2xl border-white/15 bg-white/5 px-6 py-6 text-base text-white hover:bg-white/10">
                    {siteConfig.hero.secondaryCta}
                  </Button>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {siteConfig.stats.map((stat) => (
                    <Card key={stat.label} className="rounded-3xl border-white/10 bg-white/5 shadow-2xl shadow-black/20">
                      <CardContent className="p-5">
                        <p className="text-sm text-white/60">{stat.label}</p>
                        <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                <Card className="overflow-hidden rounded-[28px] border-white/10 bg-white/5 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                  <CardHeader className="border-b border-white/10 pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">Store Overview</CardTitle>
                      <Badge className="bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15">Live Catalog</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/5 p-4">
                        <p className="text-sm text-white/60">Revenue Today</p>
                        <p className="mt-2 text-3xl font-bold">{siteConfig.brand.currency}1,280</p>
                        <p className="mt-2 text-sm text-emerald-300">+18% vs yesterday</p>
                      </div>
                      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 to-sky-500/5 p-4">
                        <p className="text-sm text-white/60">Pending Orders</p>
                        <p className="mt-2 text-3xl font-bold">24</p>
                        <p className="mt-2 text-sm text-white/70">Manage from admin later</p>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-black/30 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="font-medium">Top Categories</p>
                        <Filter className="h-4 w-4 text-white/50" />
                      </div>
                      <div className="space-y-3">
                        {siteConfig.categories.map((category) => (
                          <div key={category.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <div>
                              <p className="font-medium">{category.name}</p>
                              <p className="text-sm text-white/60">{category.description}</p>
                            </div>
                            <ChevronRight className="h-4 w-4 text-white/40" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-4 md:px-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {siteConfig.features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="rounded-3xl border-white/10 bg-white/5">
                    <CardContent className="p-6">
                      <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/65">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Catalog</p>
                <h3 className="mt-2 text-3xl font-bold">Featured & searchable products</h3>
              </div>
              <div className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Search className="h-4 w-4 text-white/50" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="border-0 bg-transparent px-0 text-white placeholder:text-white/35 focus-visible:ring-0"
                />
              </div>
            </div>

            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="mb-8 flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
                <TabsTrigger value="all" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 data-[state=active]:bg-violet-600">
                  All
                </TabsTrigger>
                {siteConfig.categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 data-[state=active]:bg-violet-600"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value={activeCategory} className="mt-0">
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="rounded-[28px] border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/[0.07]">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <Badge className="bg-white/10 text-white hover:bg-white/10">{product.type}</Badge>
                          <Badge className="bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/15">{product.stock}</Badge>
                        </div>
                        <div className="mt-5 flex items-center gap-2">
                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                            <Package className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{product.title}</h4>
                            <p className="text-xs text-white/50">{product.category}</p>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-white/65">{product.description}</p>
                        <div className="mt-4 flex items-center gap-1 text-sm text-amber-300">
                          <Star className="h-4 w-4 fill-current" /> {product.rating}
                        </div>
                        <div className="mt-4 flex items-end gap-2">
                          <span className="text-2xl font-bold">{formatPrice(product.price, siteConfig.brand.currency)}</span>
                          <span className="text-sm text-white/35 line-through">{formatPrice(product.oldPrice, siteConfig.brand.currency)}</span>
                        </div>
                        <Button onClick={() => addToCart(product)} className="mt-5 w-full rounded-2xl bg-violet-600 hover:bg-violet-500">
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
            <div className="grid gap-5 lg:grid-cols-4">
              {siteConfig.categories.map((category) => {
                const Icon = iconMap[category.icon];
                return (
                  <Card key={category.id} className={`rounded-[28px] border-white/10 bg-gradient-to-br ${category.color}`}>
                    <CardContent className="p-6">
                      <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-black/20 p-3">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-semibold">{category.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/70">{category.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <Card className="rounded-[32px] border-white/10 bg-white/5">
                <CardContent className="p-7">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Why this setup is easy</p>
                  <h3 className="mt-3 text-3xl font-bold">Simple config, premium result.</h3>
                  <div className="mt-6 space-y-4">
                    {[
                      "Change store name, contact info, announcement, and branding from siteConfig.brand.",
                      "Add new categories in one array and they appear automatically across the UI.",
                      "Add or remove products from one products array without touching layout code.",
                      "Ready to connect with backend, database, CMS, or payment gateways later.",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                        <p className="text-white/75">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[32px] border-white/10 bg-white/5">
                <CardContent className="p-7">
                  <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300">Admin starter</p>
                  <h3 className="mt-3 text-3xl font-bold">Expandable dashboard blocks</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5 text-violet-300" />
                        <p className="font-medium">Payments</p>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-white/65">Hook this card into Stripe, manual payment review, or crypto checkout later.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <div className="flex items-center gap-3">
                        <Headphones className="h-5 w-5 text-cyan-300" />
                        <p className="font-medium">Support</p>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-white/65">Link tickets, live chat, Telegram, Discord, or WhatsApp support flow.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <div className="flex items-center gap-3">
                        <Lock className="h-5 w-5 text-emerald-300" />
                        <p className="font-medium">Security</p>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-white/65">Show trust signals, order IDs, and policy notices to improve customer confidence.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                      <div className="flex items-center gap-3">
                        <LayoutDashboard className="h-5 w-5 text-amber-300" />
                        <p className="font-medium">Management</p>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-white/65">This UI can be turned into a real admin area for products, orders, users, and offers.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <Card className="rounded-[32px] border-white/10 bg-white/5">
                <CardContent className="p-7">
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Policy & trust</p>
                  <h3 className="mt-3 text-3xl font-bold">Recommended store rules</h3>
                  <div className="mt-6 space-y-4">
                    {siteConfig.policies.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                        <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-300" />
                        <p className="text-white/75">{item}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[32px] border-white/10 bg-white/5">
                <CardContent className="p-7">
                  <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Contact & support</p>
                  <h3 className="mt-3 text-3xl font-bold">Help customers fast</h3>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                      <Mail className="h-5 w-5 text-cyan-300" />
                      <div>
                        <p className="text-sm text-white/50">Email</p>
                        <p className="font-medium">{siteConfig.brand.supportEmail}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                      <Phone className="h-5 w-5 text-emerald-300" />
                      <div>
                        <p className="text-sm text-white/50">WhatsApp</p>
                        <p className="font-medium">{siteConfig.brand.whatsapp}</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-dashed border-white/15 bg-black/10 p-4 text-sm leading-6 text-white/65">
                      Replace these with your own support links, Discord invite, Telegram, or ticket desk.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-4 py-12 md:px-6">
            <Card className="rounded-[32px] border-white/10 bg-white/5">
              <CardContent className="p-7 md:p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300">FAQ</p>
                <h3 className="mt-3 text-3xl font-bold">Quick answers</h3>
                <Accordion type="single" collapsible className="mt-6 w-full">
                  {siteConfig.faq.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                      <AccordionTrigger className="text-left text-base hover:no-underline">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-white/65">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
