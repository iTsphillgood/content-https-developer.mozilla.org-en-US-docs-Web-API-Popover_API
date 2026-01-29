# Kihlströms Transport & Lastbilscenter - Digital Transformation MVP

This repository contains the technical assets for the digital transformation of Kihlströms Transport & Lastbilscenter. The project aims to convert the digital presence from informational to transaction-driven within 30 days.

## Structure

*   `backend/wordpress-theme/`: Contains the PHP code for the WordPress theme, including Custom Post Types, ACF definitions, and API integrations.
*   `frontend/`: Contains the React-based interactive components (Leasing Calculator, Tax Calculator, Accessory Configurator) designed to be embedded in the WordPress site or run in a headless architecture.
*   `planning/`: Contains strategic documents, including the sitemap and content plan.

## Key Features

1.  **Vehicle Data**: Automated data enrichment via `Biluppgifter.se` API.
2.  **Custom Post Types**: `Vehicle` (Lagerbilar) and `Accessory`.
3.  **Calculators**:
    *   **Leasing Calculator**: Estimates monthly costs.
    *   **Tax Calculator**: Compares TCO between Diesel and CNG (Biogas) specifically for Isuzu D-Max.
4.  **Accessory Logic**: Dependencies for configuring vehicles (e.g., Flakkåpa vs Flaklock).

## Setup

### Backend (WordPress)
Copy the contents of `backend/wordpress-theme/includes` into your WordPress theme's `includes` directory and require them in `functions.php`.

### Frontend
1.  Navigate to `frontend/`.
2.  Run `npm install`.
3.  Run `npm run dev` to see the components in action (requires a host app, setup with Vite).
