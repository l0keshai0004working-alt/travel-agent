import React from 'react';

/**
 * Renders a link button for the final output URL (e.g., an external itinerary link).
 * Renders nothing if no valid link is provided.
 * * @param {object} props
 * @param {object} props.data - Contains the link information.
 * @param {string} props.data.link - The URL to redirect to.
 * @param {string} props.title - Optional title for the button.
 */
const LinkFinalOutput = ({ data, title = "View Final Itinerary" }) => {
    // 1. Destructure the link from the data prop
    const finalLink = data?.link;

    // 2. Check for null or invalid link (Crucial step based on your requirement)
    if (!finalLink || typeof finalLink !== 'string' || !finalLink.startsWith('http')) {
        // If the link is null, we render nothing (as requested)
        return null;
    }

    // 3. Render the component as a clickable button/link
    return (
        <div className="mcp-card final-link-card">
            <p>Your itinerary is ready!</p>
            <a 
                href={finalLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="action-button primary"
                // Adding a small delay for user feedback if needed
                onClick={(e) => {
                    console.log("Navigating to:", finalLink);
                }}
            >
                {title} 🔗
            </a>
        </div>
    );
};

export default LinkFinalOutput;