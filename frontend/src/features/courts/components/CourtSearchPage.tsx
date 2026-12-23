import { useState } from "react";
import { Search, SlidersHorizontal, List, Map as MapIcon } from "lucide-react";
import { MOCK_COURTS } from "../mock";
import { CourtCard } from "./CourtCard";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/lib/utils";

const DISTRICTS = ["Tất cả", "Tân Bình", "Quận 1", "Quận 2", "Quận 3", "Quận 4", "Quận 5", "Quận 6", "Quận 7"];

export function CourtSearchPage() {
  const [selectedDistrict, setSelectedDistrict] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const filteredCourts = MOCK_COURTS.filter(court => {
    const matchesDistrict = selectedDistrict === "Tất cả" || court.district === selectedDistrict;
    const matchesQuery = court.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         court.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDistrict && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-muted pb-20 pt-20">
      {/* Header Section */}
      <div className="bg-transparent pt-8 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-black text-foreground ">
                Tìm sân cầu lông
              </h1>
              <span className="text-2xl">🔍</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              Tìm kiếm theo tên, địa chỉ hoặc khu vực
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-3 mb-6">
            {/* Search Input */}
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
              <input 
                type="text"
                placeholder="Tìm sân theo tên, địa chỉ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-card border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium text-foreground text-sm"
              />
            </div>
            
            <Button variant="outline" className="h-11 px-6 rounded-xl border-border bg-card hover:bg-muted font-bold text-foreground flex gap-2 text-sm">
              <SlidersHorizontal size={18} />
              Bộ lọc
            </Button>
          </div>

          {/* District Tags */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {DISTRICTS.map((district) => (
              <button
                key={district}
                onClick={() => setSelectedDistrict(district)}
                className={cn(
                  "px-5 py-2 rounded-xl whitespace-nowrap text-xs font-bold transition-all border",
                  selectedDistrict === district 
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-court-deep/10" 
                    : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"
                )}
              >
                {district}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            TÌM THẤY <span className="text-foreground font-black">{filteredCourts.length}</span> SÂN
          </p>

          <div className="flex bg-card border border-border p-1 rounded-xl shadow-sm">
            <button 
              onClick={() => setViewMode("list")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-2 transition-all uppercase tracking-wider",
                viewMode === "list" ? "bg-secondary text-primary" : "text-muted-foreground hover:text-muted-foreground"
              )}
            >
              <List size={14} /> Danh sách
            </button>
            <button 
              onClick={() => setViewMode("map")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-2 transition-all uppercase tracking-wider",
                viewMode === "map" ? "bg-secondary text-primary" : "text-muted-foreground hover:text-muted-foreground"
              )}
            >
              <MapIcon size={14} /> Bản đồ
            </button>
          </div>
        </div>

        {viewMode === "list" ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredCourts.length > 0 ? (
              filteredCourts.map((court) => (
                <CourtCard key={court.id} court={court} />
              ))
            ) : (
              <div className="bg-card rounded-[2.5rem] p-20 text-center border border-border shadow-sm">
                <div className="w-20 h-20 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Search className="text-muted-foreground" size={32} />
                </div>
                <h3 className="text-xl font-black text-foreground mb-2">Không tìm thấy sân</h3>
                <p className="text-muted-foreground text-sm font-medium">Hãy thử thay đổi từ khóa hoặc khu vực lọc của bạn nhé!</p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-card rounded-[2.5rem] h-[60vh] flex items-center justify-center border border-border shadow-sm">
            <div className="text-center">
              <MapIcon size={48} className="mx-auto text-primary mb-4" />
              <p className="text-muted-foreground font-bold">Chức năng bản đồ đang được phát triển...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
