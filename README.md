# React JavaScript Admin Template

A modern React admin dashboard template built with cutting-edge technologies and inspired by Keycloak's admin-ui architecture.

## 🚀 Features

- **Modern React 18** with functional components and hooks
- **Vite** for lightning-fast development and building
- **TailwindCSS** for utility-first styling
- **shadcn/ui** for beautiful, accessible UI components
- **React Router** with advanced routing patterns
- **TanStack Query** for efficient data fetching and caching
- **Zustand** for lightweight state management
- **React Hook Form** for form handling
- **TypeScript-ready** architecture (using JSDoc for now)

## 🏗️ Architecture

The project follows a router-based system inspired by Keycloak's admin-ui:

### Router System Features
- **Feature-Based Organization** - Each sidebar feature has its own route folder
- **Route Merging** - All feature routes are merged at the root admin level
- **Nested Routes** with layout components
- **Access Control** based on user roles
- **Breadcrumb Navigation** with automatic generation
- **Modular Route Organization** for scalability

### Feature-Based Routing Architecture
Following Keycloak's pattern, each feature is organized as:
```
routes/
├── [feature-name]/
│   ├── index.js         # Export feature routes
│   └── routes.js        # Feature route definitions
└── adminRoutes.js       # Merges all feature routes
```

This allows for:
- **Independent Development** - Teams can work on features separately
- **Easy Maintenance** - Routes are co-located with their features
- **Scalable Architecture** - New features can be added without affecting others

### Key Components
- `Root` - Main app wrapper with providers
- `AdminLayout` - Admin dashboard layout with sidebar and header
- `PageNav` - Sidebar navigation with role-based access
- `PageBreadcrumbs` - Dynamic breadcrumb navigation

### State Management
- **Zustand** for authentication state
- **React Query** for server state and caching
- **React Hook Form** for form state

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components
│   └── ui/              # shadcn/ui components
├── hooks/               # Custom hooks
├── pages/               # Page components
│   └── admin/           # Admin pages
├── providers/           # Context providers
├── routes/              # Feature-based route definitions
│   ├── dashboard/       # Dashboard feature routes
│   ├── users/           # Users feature routes
│   ├── clients/         # Clients feature routes
│   ├── analytics/       # Analytics feature routes
│   ├── settings/        # Settings feature routes
│   ├── adminRoutes.js   # Merged admin routes
│   └── routes.jsx       # Root route configuration
├── stores/              # Zustand stores
└── types/               # Type definitions (JSDoc)
```

## 🎯 Pages Included

### Dashboard
- System overview with key metrics
- Recent activity feed
- System status monitoring

### Users Management
- User listing with search and filtering
- Role-based access control
- User creation and management

### Clients Management
- OAuth client management
- Client statistics and monitoring
- Support for public and confidential clients

### Analytics
- User activity analytics
- System performance metrics
- Weekly usage patterns

### Settings
- Multi-tab configuration interface
- General, Security, Notifications, Appearance, and System settings
- Real-time form validation

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-javascript
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📝 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## 🔧 Configuration

### Adding New Features
1. Create a new folder in `src/routes/[feature-name]/`
2. Create `routes.js` with your feature's route definitions
3. Create `index.js` to export your routes
4. Add feature routes to `adminRoutes.js`:
   ```js
   import { featureRoutes } from './feature-name';
   
   // Add to children array
   ...featureRoutes
   ```
5. Add navigation item to `PageNav.jsx`

### Adding New Routes to Existing Features
1. Create page component in `src/pages/admin/`
2. Add route definition to the feature's `routes.js` file
3. Configure access control and breadcrumbs in the route handle

### Role-Based Access Control
Roles are managed in the `useAccess` hook:
- `admin` - Full system access
- `user-manager` - User management access
- `client-manager` - Client management access

### Customizing UI
- Modify `tailwind.config.js` for theme customization
- Update shadcn/ui component styles as needed
- Configure dark/light mode in settings

## 🛡️ Security Features

- Role-based route protection
- Session management
- Secure authentication flow
- CSRF protection ready

## 📱 Responsive Design

Fully responsive design that works on:
- Desktop computers
- Tablets
- Mobile devices

## 🎨 UI Components

Built with shadcn/ui components:
- Cards, Buttons, Forms
- Navigation, Breadcrumbs
- Tables, Badges, Icons
- Tabs, Modals, Toasts

## 🔮 Future Enhancements

- [ ] Add more authentication providers
- [ ] Implement real API integration
- [ ] Add data export functionality
- [ ] Enhanced analytics with charts
- [ ] Multi-language support
- [ ] Theme customization UI

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using modern React ecosystem