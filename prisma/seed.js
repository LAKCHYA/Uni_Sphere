const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create a mock user
  const hashedPassword = await bcrypt.hash("password123", 10);
  
  let user = await prisma.user.findUnique({
    where: { email: "reels_creator@lpu.in" }
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: "reels_creator@lpu.in",
        name: "Campus Creator",
        bio: hashedPassword, // Store mock password in bio
      }
    });
  }

  console.log("Mock user created/found:", user.email);

  // Add some mock video posts (reels)
  const mockReels = [
    {
      content: "First look at the new campus library! 📚✨ #LPU #CampusLife",
      mediaUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Small sample video
      mediaType: "VIDEO",
      authorId: user.id
    },
    {
      content: "Tech club meetup was amazing today! 💻🚀",
      mediaUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaType: "VIDEO",
      authorId: user.id
    },
    {
      content: "Sunset over the main building 🌅",
      mediaUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000",
      mediaType: "IMAGE",
      authorId: user.id
    }
  ];

  for (const reel of mockReels) {
    await prisma.post.create({
      data: reel
    });
  }

  console.log("Mock reels seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
