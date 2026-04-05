import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Menghapus data lama agar tidak duplikat saat dijalankan ulang
  await prisma.booking.deleteMany();
  await prisma.barber.deleteMany();

  await prisma.barber.createMany({
    data: [
      {
        name: 'Budi "The Clipper"',
        profilePic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
        bio: "Ahli potongan fade dan hair tattoo dengan pengalaman 5 tahun.",
        specialty: "Fade Master",
      },
      {
        name: "Andi Classic",
        profilePic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andi",
        bio: "Spesialis gaya rambut klasik, pompadour, dan wet look.",
        specialty: "Classic Cut",
      },
      {
        name: "Santi Scissors",
        profilePic: "https://api.dicebear.com/7.x/avataaars/svg?seed=Santi",
        bio: "Pakar gunting manual dan styling rambut panjang pria.",
        specialty: "Scissor Cut",
      },
    ],
  });
  console.log("✅ Data barber berhasil ditambahkan!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
