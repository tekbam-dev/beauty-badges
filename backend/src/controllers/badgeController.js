import {prisma} from "../config/database.js";

export const createBadge = async (req, res) => {
    try {
        const {
            name,
            type,
            text,
            backgroundColor,
            textColor
        } = req.body;

        const newBadge = await prisma.badgeTemplate.create({
            data: {
                name,
                type,
                text,
                backgroundColor,
                textColor
            }
        });

        return res.status(201).json({
            message: "Badge template created successfully",
            badge: newBadge
        });

    } catch (error) {
        console.error("Error creating badge:", error);

        return res.status(500).json({
            message: "Failed to create badge template"
        });
    }
};
