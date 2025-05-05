Exit Interview Dashboard
=====================

A React-based dashboard for analyzing and visualizing exit interview data using Airtable as a backend.

Environment Requirements
----------------------
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher

Required Tools & Services
------------------------
1. Airtable Account
   - Base with exit interview data
   - API key with read access
   - Base ID and table name

2. Azure OpenAI Service
   - API endpoint
   - API key
   - GPT-4 deployment name

3. Web Hosting Platform
   - Netlify (recommended)
   - Any static site hosting service

Setup Instructions
-----------------
1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```

3. Create a .env file with the following variables:
   ```
   VITE_AIRTABLE_API_KEY=your_airtable_api_key
   VITE_AIRTABLE_BASE_ID=your_base_id
   VITE_AIRTABLE_TABLE_NAME=your_table_name
   VITE_AZURE_OPENAI_KEY=your_azure_openai_key
   VITE_AZURE_OPENAI_ENDPOINT=your_azure_endpoint
   VITE_AZURE_DEPLOYMENT_NAME=your_deployment_name
   ```

4. Start development server:
   ```
   npm run dev
   ```

5. Build for production:
   ```
   npm run build
   ```

Deployment
----------
1. Connect your repository to Netlify
2. Configure environment variables in Netlify dashboard
3. Deploy using the build command: `npm run build`
4. Set the publish directory to: `dist`

Browser Support
--------------
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Note: Internet Explorer is not supported.