"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { locations, properties, propertyTypes } from "@/data/properties";

export function SmartSearchWidget() {
  const router = useRouter();
  const [status, setStatus] = useState<"buy" | "rent">("buy");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("all");
  const [price, setPrice] = useState<number[]>([100000, 2500000]);
  const [beds, setBeds] = useState("any");
  const [baths, setBaths] = useState("any");

  const maxPrice = Math.max(...properties.map((p) => p.price));

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set("status", status);
    if (location) params.set("location", location);
    if (type !== "all") params.set("type", type);
    params.set("minPrice", price[0].toString());
    params.set("maxPrice", price[1].toString());
    if (beds !== "any") params.set("beds", beds);
    if (baths !== "any") params.set("baths", baths);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="glass premium-shadow rounded-2xl border-white/60 p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <div>
          <Label>Status</Label>
          <Select value={status} onValueChange={(value: "buy" | "rent") => setStatus(value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="buy">Buy</SelectItem>
              <SelectItem value="rent">Rent</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Location</Label>
          <Select value={location || "all"} onValueChange={(value) => setLocation(value === "all" ? "" : value)}>
            <SelectTrigger><SelectValue placeholder="Any location" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any location</SelectItem>
              {locations.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Type</Label>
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
        <div>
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
        <div>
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
        <div className="flex items-end">
          <Button onClick={handleSearch} className="h-11 w-full gap-2">
            <Search className="h-4 w-4" /> Search
          </Button>
        </div>
      </div>

      <div className="mt-5 grid gap-2 md:grid-cols-[1fr_auto] md:items-center">
        <Label>Price range</Label>
        <p className="text-sm text-slate-600">
          ${price[0].toLocaleString()} - ${price[1].toLocaleString()}
        </p>
      </div>
      <Slider
        value={price}
        min={1000}
        max={Math.max(maxPrice, 3000000)}
        step={5000}
        className="mt-3"
        onValueChange={(values) => setPrice(values as number[])}
      />

      <div className="mt-4">
        <Label htmlFor="free-search">Keyword (optional)</Label>
        <Input id="free-search" placeholder="Waterfront, new build, skyline..." />
      </div>
    </div>
  );
}

