import courtDefault from "@/assets/court-default.webp";

export interface Court {
  id: string;
  name: string;
  address: string;
  price: number;
  availableSlots: number;
  imageUrl: string;
  district: string;
}

export const MOCK_COURTS: Court[] = [
  {
    id: "1",
    name: "Sân Cầu Lông Quận 3 Pro Center",
    address: "88 Nam Kỳ Khởi Nghĩa, Phường 7, Quận 3",
        price: 100000,
    availableSlots: 2,
    imageUrl: courtDefault,
    district: "Quận 3",
  },
  {
    id: "2",
    name: "Sân Cầu Lông Tân Bình Sports",
    address: "123 Lê Văn Sỹ, Phường 13, Tân Bình",
        price: 80000,
    availableSlots: 3,
    imageUrl: "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?w=800&auto=format&fit=crop",
    district: "Tân Bình",
  },
  {
    id: "3",
    name: "Cầu Lông Phú Mỹ Hưng Elite",
    address: "456 Nguyễn Lương Bằng, Phú Mỹ Hưng, Quận 7",
        price: 120000,
    availableSlots: 4,
    imageUrl: "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?w=800&auto=format&fit=crop",
    district: "Quận 7",
  },
  {
    id: "4",
    name: "Sân Cầu Lông Quận 9 Champion",
    address: "12 Đỗ Xuân Hợp, Phước Long A, TP. Thủ Đức",
        price: 70000,
    availableSlots: 4,
    imageUrl: courtDefault,
    district: "Quận 9",
  },
  {
    id: "5",
    name: "Cầu Lông Bình Thạnh Azure",
    address: "789 Phan Văn Trị, Phường 12, Bình Thạnh",
        price: 90000,
    availableSlots: 1,
    imageUrl: courtDefault,
    district: "Bình Thạnh",
  },
  {
    id: "6",
    name: "Sân Cầu Lông Gò Vấp Star",
    address: "321 Quang Trung, Phường 10, Gò Vấp",
        price: 85000,
    availableSlots: 5,
    imageUrl: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&auto=format&fit=crop",
    district: "Gò Vấp",
  },
];
