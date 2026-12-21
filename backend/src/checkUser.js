
// import { prisma } from "./config/database.js";

// try {
//     // Find the section we created earlier.
//     const section = await prisma.section.findUnique({
//         where: {
//             userId_slug: {
//                 userId: 1,
//                 slug: "summer-sale-announcement"
//             }
//         }
//     });

//     if (!section) {
//         throw new Error("Section not found.");
//     }

//     // Update the section's status to published.
//     await prisma.section.update({
//         where: {
//             id: section.id
//         },
//         data: {
//             status: "published"
//         }
//     });

//     // Publish its first version by recording the publication date.
//     await prisma.sectionVersion.update({
//         where: {
//             sectionId_versionNumber: {
//                 sectionId: section.id,
//                 versionNumber: 1
//             }
//         },
//         data: {
//             publishedAt: new Date()
//         }
//     });

//     console.log("Section published successfully!");
//     console.log("Section ID:", section.id);

// } catch (error) {
//     console.error("Unable to publish section:", error);

// } finally {
//     await prisma.$disconnect();
// }
