
// ============================================================
// 1. API CONFIGURATION
// ============================================================

// The base URL of our Beauty Badges backend.
//
// During local development, our Express server runs on port 5000.
//
// Later, when we deploy Beauty Badges, we will replace this
// address with our production API domain.
const API_BASE_URL = "http://localhost:5000";


// ============================================================
// 2. CREATE OUR CUSTOM HTML ELEMENT
// ============================================================

// We define a JavaScript class for our custom HTML element.
//
// HTMLElement is a built-in browser class.
// By extending HTMLElement, our class inherits the standard
// functionality of a normal HTML element.
//
// We can then create our own HTML tag:
// <beauty-announcement-bar></beauty-announcement-bar>

class BeautyAnnouncementBar extends HTMLElement {


    // --------------------------------------------------------
    // 2.1 CONSTRUCTOR
    // --------------------------------------------------------

    constructor() {

        // Call the constructor of the parent class (HTMLElement).
        //
        // In a derived JavaScript class, super() must be called
        // before accessing 'this'.
        super();


        // Create a Shadow DOM for this custom element.
        //
        // Shadow DOM creates an encapsulated DOM tree.
        // This helps prevent the customer's website CSS from
        // interfering with our component's internal styling.
        //
        // mode: "open" means JavaScript can access this Shadow DOM
        // through this.shadowRoot.
        this.attachShadow({ mode: "open" });
    }


    // --------------------------------------------------------
    // 2.2 CONNECTED CALLBACK
    // --------------------------------------------------------

    // connectedCallback() is a lifecycle method provided by
    // the browser's Custom Elements API.
    //
    // The browser automatically calls this method when our
    // custom element is connected to the document.
    //
    // We use it to start loading the section configuration.
    connectedCallback() {

        // Call our method to retrieve the section from the API.
        //
        // loadSection() is asynchronous because an HTTP request
        // takes time to complete.
        this.loadSection();
    }



    // Identify the section type and select the appropriate renderer.
renderSection(section) {

    // Read the section type returned by our API.
    const sectionType = section.type;

    // Check which type of section we need to display.
    switch (sectionType) {

        case "announcement-bar":

            // Send the configuration to the announcement bar renderer.
            this.renderAnnouncementBar(section.config);
            break;

        default:

            // Display a message if the section type is not supported.
            this.shadowRoot.textContent = "Unsupported section type.";
    }
}

    // ========================================================
    // 3. LOAD SECTION CONFIGURATION FROM OUR BACKEND
    // ========================================================

    // async allows us to use await inside this method.
    //
    // This method is responsible for:
    // 1. Reading the section ID.
    // 2. Requesting the section from our backend.
    // 3. Reading the JSON response.
    // 4. Passing the configuration to our render() method.
    async loadSection() {


        // ----------------------------------------------------
        // 3.1 GET SECTION ID FROM HTML ATTRIBUTE
        // ----------------------------------------------------

        // Read the section-id attribute from our custom element.
        //
        // Example:
        // <beauty-announcement-bar section-id="123">
        //
        // getAttribute() returns the attribute value as a string.
        const sectionId = this.getAttribute("section-id");


        // Check whether the customer provided a section ID.
        //
        // If the ID is missing, we cannot identify which section
        // configuration we need to retrieve.
        if (!sectionId) {

            // Display an error inside our Shadow DOM.
            this.shadowRoot.textContent = "Section ID is missing.";

            // return stops the execution of this method.
            return;
        }


        // ----------------------------------------------------
        // 3.2 MAKE THE API REQUEST
        // ----------------------------------------------------

        // try...catch allows us to handle errors that may occur
        // while requesting or processing the API response.
        try {


            // fetch() is a browser API used to make HTTP requests.
            //
            // We construct the API URL using:
            // - API_BASE_URL: our backend address.
            // - /api/sections/: our API route.
            // - sectionId: the section we want to retrieve.
            //
            // encodeURIComponent() safely encodes the ID for
            // inclusion in the URL.
            //
            // fetch() uses GET by default.
            const response = await fetch(
                `${API_BASE_URL}/api/sections/${encodeURIComponent(sectionId)}`
            );


            // ------------------------------------------------
            // 3.3 CHECK THE HTTP RESPONSE
            // ------------------------------------------------

            // response.ok is true when the HTTP status is
            // between 200 and 299.
            //
            // For example:
            // 200 = Successful request.
            // 404 = Resource not found.
            // 500 = Internal server error.
            //
            // fetch() does not automatically throw an error
            // for HTTP error statuses such as 404 or 500.
            // Therefore, we check response.ok ourselves.
            if (!response.ok) {

                throw new Error(
                    "Unable to retrieve section configuration."
                );
            }


            // ------------------------------------------------
            // 3.4 CONVERT JSON INTO A JAVASCRIPT OBJECT
            // ------------------------------------------------

            // Our Express backend sends the configuration as JSON.
            //
            // response.json() reads the response body and parses
            // the JSON into a normal JavaScript object.
            //
            // We use await because reading the response body
            // is also asynchronous.
            const result = await response.json();


            // Check the success property returned by our API.
            //
            // This is an application-level check.
            // It is separate from checking response.ok above.
            if (!result.success) {

                throw new Error(
                    "Section configuration could not be loaded."
                );
            }


            // ------------------------------------------------
            // 3.5 EXTRACT SECTION CONFIGURATION
            // ------------------------------------------------

            // Our API response has this structure:
            //
            // {
            //     success: true,
            //     data: {
            //         id: "123",
            //         config: {
            //             message: "...",
            //             linkText: "...",
            //             linkUrl: "..."
            //         }
            //     }
            // }
            //
            // We only need the config object to render the bar.
           // Pass the complete section data to our section renderer.
        // This includes the section type and its configuration.
            this.renderSection(result.data);


        } catch (error) {


            // ------------------------------------------------
            // 3.6 HANDLE ERRORS
            // ------------------------------------------------

            // Log the actual error in the browser's developer console.
            //
            // This helps us diagnose problems during development.
            console.error("Beauty Badges error:", error);


            // Display a user-friendly error message.
            //
            // We avoid displaying technical error details
            // directly to visitors.
            this.shadowRoot.textContent =
                "Unable to load announcement bar.";
        }
    }


    // ========================================================
    // 4. RENDER THE ANNOUNCEMENT BAR
    // ========================================================

    // This method receives the configuration object retrieved
    // from our backend.
    //
    // Its responsibility is to create and display the HTML.
    //
    // Notice that this method does not make API requests.
    // It only handles presentation.
    renderAnnouncementBar(config){


        // ----------------------------------------------------
        // 4.1 CREATE THE COMPONENT HTML AND CSS
        // ----------------------------------------------------

        // innerHTML replaces the existing contents of our Shadow DOM.
        //
        // We define our HTML structure and CSS together.
        //
        // The template is static and controlled by us.
        // We do not insert customer-provided configuration directly
        // into this HTML string.
        this.shadowRoot.innerHTML = `

            <style>

                /* Main announcement bar styling */
                .announcement-bar {
                    background-color: #263E70;
                    color: #FFFFFF;
                    padding: 15px 20px;
                    text-align: center;
                    font-family: Arial, sans-serif;
                    font-size: 16px;
                }

                /* Announcement link styling */
                .announcement-bar a {
                    color: #FFFFFF;
                    font-weight: bold;
                    margin-left: 10px;
                    text-decoration: underline;
                }

            </style>


            <!-- Announcement bar HTML structure -->

            <div class="announcement-bar">

                <!-- Message will be inserted here -->
                <span class="message"></span>

                <!-- Link text and URL will be inserted here -->
                <a class="link"></a>

            </div>
        `;


        // ----------------------------------------------------
        // 4.2 FIND HTML ELEMENTS INSIDE SHADOW DOM
        // ----------------------------------------------------

        // querySelector() searches for an element using a CSS selector.
        //
        // We search inside shadowRoot rather than the entire document.
        //
        // This is important because our component's internal elements
        // belong to its Shadow DOM.

        const bar = this.shadowRoot.querySelector(
            ".announcement-bar"
        );

        const message = this.shadowRoot.querySelector(
            ".message"
        );

        const link = this.shadowRoot.querySelector(
            ".link"
        );


        // ----------------------------------------------------
        // 4.3 INSERT DYNAMIC CONTENT
        // ----------------------------------------------------

        // textContent inserts plain text into an HTML element.
        //
        // We deliberately use textContent instead of innerHTML
        // for configuration values.
        //
        // This prevents a message containing HTML markup from
        // being interpreted as executable HTML.
        message.textContent = config.message;

        // Set the text displayed by the link.
        link.textContent = config.linkText;


        // ----------------------------------------------------
        // 4.4 VALIDATE THE LINK URL
        // ----------------------------------------------------

        // URL() parses and validates the supplied URL.
        //
        // We only allow HTTP and HTTPS protocols.
        //
        // This prevents unsafe protocols such as javascript:
        // from being assigned to the link.
        try {

            const url = new URL(config.linkUrl);

            if (
                url.protocol === "https:" ||
                url.protocol === "http:"
            ) {

                // Assign the validated URL to the link.
                link.href = url.href;

            } else {

                // Remove the link if its protocol is not allowed.
                link.remove();
            }

        } catch {

            // If the URL is invalid, remove the link.
            link.remove();
        }


        // ----------------------------------------------------
        // 4.5 APPLY DYNAMIC COLOURS
        // ----------------------------------------------------

        // Apply the background colour returned by our backend.
        bar.style.backgroundColor = config.backgroundColor;

        // Apply the announcement text colour.
        bar.style.color = config.textColor;

        // Apply the same text colour to the link.
        link.style.color = config.textColor;
    }
}


// ============================================================
// 5. REGISTER OUR CUSTOM ELEMENT
// ============================================================

// customElements.define() registers our custom HTML element
// with the browser.
//
// First argument:
// The name of our custom HTML tag.
//
// Second argument:
// The JavaScript class that controls its behaviour.
//
// After registration, the browser knows how to handle:
//
// <beauty-announcement-bar></beauty-announcement-bar>
//
// Custom element names must contain a hyphen.
customElements.define(
    "beauty-announcement-bar",
    BeautyAnnouncementBar
);
