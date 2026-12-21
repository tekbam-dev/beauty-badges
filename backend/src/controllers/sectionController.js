// Import prisma client from config/database.js ( below code ). It is use to converse with the database through Node J

import { prisma } from "../config/database.js";

// Retrieve a published section and its latest published version.
export const getSection = async (req, res) => {

    try {

        // ------------------------------------------------
        // 1. READ AND VALIDATE THE SECTION ID
        // ------------------------------------------------

        // URL parameters arrive as strings.
        // Our Prisma Section model uses an integer ID.
        const sectionId = Number(req.params.id);

        // Check that the supplied ID is a valid positive integer.
        if (!Number.isInteger(sectionId) || sectionId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid section ID."
            });
        }


        // ------------------------------------------------
        // 2. RETRIEVE THE SECTION FROM THE DATABASE
        // ------------------------------------------------

        // findUnique() searches for a record using a unique field.
        //
        // Our Section model has an integer primary key called id.
        //
        // We also retrieve its published versions.
        const section = await prisma.section.findUnique({

            where: {
                id: sectionId
            },

            // Select only the information needed by our public API.
            select: {
                id: true,
                name: true,
                type: true,
                status: true,

                // Retrieve the latest published version.
                versions: {
                    where: {
                        publishedAt: {
                            not: null
                        }
                    },

                    orderBy: {
                        versionNumber: "desc"
                    },

                    take: 1,

                    select: {
                        versionNumber: true,
                        configJson: true,
                        publishedAt: true
                    }
                }
            }
        });


        // ------------------------------------------------
        // 3. CHECK WHETHER THE SECTION CAN BE DISPLAYED
        // ------------------------------------------------

        // A section may not exist, may still be a draft,
        // or may not have a published version.
        if (
            !section ||
            section.status !== "published" ||
            section.versions.length === 0
        ) {
            return res.status(404).json({
                success: false,
                message: "Published section not found."
            });
        }


        // ------------------------------------------------
        // 4. CONVERT CONFIGURATION JSON INTO AN OBJECT
        // ------------------------------------------------

        // configJson is stored as a String in our database.
        //
        // JSON.parse() converts that string into a JavaScript object.
        const config = JSON.parse(section.versions[0].configJson);


        // ------------------------------------------------
        // 5. RETURN THE SECTION CONFIGURATION
        // ------------------------------------------------

        return res.status(200).json({

            success: true,

            data: {
                id: section.id,
                name: section.name,
                type: section.type,
                version: section.versions[0].versionNumber,
                config: config
            }
        });


    } catch (error) {

        // Log technical details for debugging.
        console.error("Get section error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve section."
        });
    }
};
