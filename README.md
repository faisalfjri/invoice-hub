# Invoice Hub

This project is a simple invoice management system built with Next.js 15 App Router, React Hook Form, Zod validation, Dexie.js, TailwindCss and MUI components. The application consists of two main pages: the Add Invoice page and the My Invoices page.

## Features

### Add Invoice Page

![Add Invoice Page](public/screenshots/add-invoice.png)

- Clean form interface with fields:
  - Invoice Name (with validation)
  - Invoice Number (auto-generated with "INV" prefix)
  - Due Date (with date picker)
  - Amount (with currency formatting in Rupiah)
  - Status dropdown (Paid/Unpaid/Pending)
- Success notification toast after submission
- Validation using React Hook Form and Zod

### My Invoices Page

![My Invoices Page](public/screenshots/list-invoices.png)

- Table view of invoices with columns:
  - Invoice Name & Number
  - Due Date
  - Status (with colored badges: green for Paid, red for Unpaid, yellow for Pending)
  - Amount (formatted in Rupiah)
  - Actions menu (Delete)
- Search functionality (updates URL query params)
- Status filter dropdown (updates URL query params)
- Data persistence to prevent loss on page refresh
- Proper loading and error states
- Responsive design

## Technologies Used

- **Next.js 15 (App Router)** for frontend framework
- **TypeScript** with strict mode enabled
- **React Hook Form** for form handling
- **Zod** for validation
- **MUI (Material-UI)** for UI components
- **Tailwind CSS** for styling and responsive design
- **Dexie.js** for client-side IndexedDB storage

## Setup Instructions

### Prerequisites

- Node.js 18+
- pnpm or npm

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/faisalfjri/invoice-hub.git
   cd invoice-hub
   ```
2. Install dependencies:
   ```sh
   npm install --force
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```

## Technical Decisions

- **Next.js App Router**: Provides better performance and server-side rendering.
- **React Hook Form & Zod**: Efficient and scalable form validation.
- **MUI Components**: Ensures a consistent design and responsive UI.
- **Dexie.js**: Keeps invoices data persistent on refresh.

## License

This project is open-source under the MIT License.

## Author

[Faisal Fajri](https://github.com/faisalfjri)
