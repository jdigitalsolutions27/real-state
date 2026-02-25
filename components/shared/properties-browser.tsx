"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter, MapPinned } from "lucide-react";
import { PropertyCard } from "@/components/shared/property-card";
import { PropertyCardSkeleton } from "@/components/shared/property-card-skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { amenities, locations, properties, propertyTypes } from "@/data/properties";
import type { Amenity, ListingStatus, Property } from "@/lib/types";

type SortKey = "latest" | "priceAsc" | "priceDesc" | "areaDesc";

export function PropertiesBrowser({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const maxPrice = Math.max(...properties.map((p) => p.price));
  const maxArea = Math.max(...properties.map((p) => p.areaSqft));

  const [status, setStatus] = useState<ListingStatus>((searchParams.status as ListingStatus) ?? "buy");
  const [location, setLocation] = useState((searchParams.location as string) ?? "all");
  const [type, setType] = useState((searchParams.type as string) ?? "all");
  const [priceRange, setPriceRange] = useState<number[]>([
    Number(searchParams.minPrice) || 1000,
    Number(searchParams.maxPrice) || maxPrice,
  ]);
  const [beds, setBeds] = useState((searchParams.beds as string) ?? "any");
  const [baths, setBaths] = useState((searchParams.baths as string) ?? "any");
  const [areaRange, setAreaRange] = useState<number[]>([450, maxArea]);
  const [amenityQuery, setAmenityQuery] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("latest");
  const [view, setView] = useState((searchParams.view as string) === "map" ? "map" : "grid");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [status, location, type, beds, baths, sort, view, priceRange, areaRange, amenityQuery]);

  const filtered = useMemo(() => {
    let result = properties.filter((property) => {
      const statusMatch = property.status === status;
      const locationMatch = location === "all" ? true : property.areaName === location;
      const typeMatch = type === "all" ? true : property.type === type;
      const bedMatch = beds === "any" ? true : property.beds >= Number(beds);
      const bathMatch = baths === "any" ? true : property.baths >= Number(baths);
      const priceMatch = property.price >= priceRange[0] && property.price <= priceRange[1];
      const areaMatch = property.areaSqft >= areaRange[0] && property.areaSqft <= areaRange[1];
      const amenityMatch =
        amenityQuery.length === 0
          ? true
          : amenityQuery.every((item) => property.amenities.includes(item as Amenity));

      return statusMatch && locationMatch && typeMatch && bedMatch && bathMatch && priceMatch && areaMatch && amenityMatch;
    });

    if (sort === "priceAsc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "areaDesc") result = [...result].sort((a, b) => b.areaSqft - a.areaSqft);

    return result;
  }, [status, location, type, beds, baths, priceRange, areaRange, amenityQuery, sort]);

  const toggleAmenity = (value: string) => {
    setAmenityQuery((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const Filters = (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Status</Label>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${status === "buy" ? "bg-white shadow" : "text-slate-600"}`}
            onClick={() => setStatus("buy")}
          >
            Buy
          </button>
          <button
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${status === "rent" ? "bg-white shadow" : "text-slate-600"}`}
            onClick={() => setStatus("rent")}
          >
            Rent
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Location</Label>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All locations</SelectItem>
            {locations.map((item) => (
              <SelectItem key={item} value={item}>{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Property type</Label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {propertyTypes.map((item) => (
              <SelectItem key={item} value={item}>{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Price range</Label>
        <p className="text-sm text-slate-600">${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}</p>
        <Slider
          value={priceRange}
          min={1000}
          max={maxPrice}
          step={5000}
          onValueChange={(values) => setPriceRange(values as number[])}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Beds</Label>
          <Select value={beds} onValueChange={setBeds}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Baths</Label>
          <Select value={baths} onValueChange={setBaths}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label>Area range (sqft)</Label>
        <p className="text-sm text-slate-600">{areaRange[0]} - {areaRange[1]} sqft</p>
        <Slider
          value={areaRange}
          min={450}
          max={maxArea}
          step={50}
          onValueChange={(values) => setAreaRange(values as number[])}
        />
      </div>

      <div className="space-y-3">
        <Label>Amenities</Label>
        <Input placeholder="Search amenities" readOnly value={amenityQuery.join(", ") || "Select amenities"} />
        <div className="flex flex-wrap gap-2">
          {amenities.map((item) => (
            <button
              key={item}
              onClick={() => toggleAmenity(item)}
              className={`rounded-full border px-3 py-1 text-xs ${amenityQuery.includes(item) ? "border-amber-400 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-600"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container-tight section-pad">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-4xl text-slate-900">Property Listings</h1>
          <p className="text-slate-600">Refined search with verified inventory and quick inquiry actions.</p>
        </div>
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="gap-2 lg:hidden">
                <Filter className="h-4 w-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">{Filters}</div>
            </SheetContent>
          </Sheet>
          <Select value={sort} onValueChange={(value) => setSort(value as SortKey)}>
            <SelectTrigger className="w-[170px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest</SelectItem>
              <SelectItem value="priceAsc">Price: Low to High</SelectItem>
              <SelectItem value="priceDesc">Price: High to Low</SelectItem>
              <SelectItem value="areaDesc">Area: Largest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="sticky top-24 hidden h-fit rounded-2xl border bg-white p-5 lg:block">{Filters}</aside>
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-4">
            <Tabs value={view} onValueChange={setView}>
              <TabsList>
                <TabsTrigger value="grid">Grid View</TabsTrigger>
                <TabsTrigger value="map">Map View</TabsTrigger>
              </TabsList>
            </Tabs>
            <p className="text-sm text-slate-600">{filtered.length} properties found</p>
          </div>

          {view === "map" ? (
            <div className="overflow-hidden rounded-2xl border bg-white">
              <div className="relative aspect-[16/8] w-full">
                <iframe
                  title="Map placeholder"
                  src="https://maps.google.com/maps?q=miami%20fl&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between p-4">
                <p className="text-sm text-slate-600">Map mode active. Select a listing below to view full details.</p>
                <Button variant="outline" asChild>
                  <a href="#listing-grid" className="gap-2"><MapPinned className="h-4 w-4" /> Jump to listings</a>
                </Button>
              </div>
            </div>
          ) : null}

          <div id="listing-grid" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => <PropertyCardSkeleton key={index} />)
              : filtered.map((property: Property) => <PropertyCard key={property.id} property={property} />)}
          </div>

          {!loading && filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white p-8 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No listings match your filters</h3>
              <p className="mt-2 text-sm text-slate-600">Try widening your price range or removing a few amenity filters.</p>
              <div className="mt-3 flex justify-center gap-2">
                {amenityQuery.slice(0, 3).map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

