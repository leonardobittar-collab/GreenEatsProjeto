# GreenEats Product Management - Design Guidelines

## Design Approach
**Utility-Focused System Approach**: This is a CRUD management interface prioritizing clarity, efficiency, and ease of use. Drawing from Material Design principles for data-dense applications with clean, functional aesthetics appropriate for internal business tools.

## Color Palette
- **Primary Green**: #6CC070 (actions, CTAs, highlights)
- **Background**: White (#FFFFFF)
- **Soft Gray**: #F5F5F5 (table alternating rows, section backgrounds)
- **Border Gray**: #E0E0E0 (table borders, input borders)
- **Text Primary**: #333333
- **Text Secondary**: #666666
- **Error Red**: #E53E3E (validation errors)
- **Success Green**: #48BB78 (success messages)

## Typography
- **Font Family**: 'Inter' or 'Roboto' from Google Fonts (clean, modern sans-serif)
- **Headings**: 
  - H1: 28px, weight 600 (page titles)
  - H2: 20px, weight 500 (section headers)
- **Body Text**: 15px, weight 400, line-height 1.6
- **Table Headers**: 14px, weight 600, uppercase, letter-spacing 0.5px
- **Button Text**: 14px, weight 500
- **Form Labels**: 13px, weight 500, color #666666

## Layout & Spacing System
**Tailwind Units**: Use 4, 6, 8, 12, 16, 24 for consistent spacing (p-4, m-6, gap-8, etc.)

- **Page Container**: max-width 1200px, centered, px-6 py-8
- **Card Padding**: p-6
- **Form Field Spacing**: gap-6 between fields
- **Table Cell Padding**: px-4 py-3
- **Button Padding**: px-6 py-2.5

## Component Library

### Navigation Header
- Full-width bar with soft shadow
- Logo/brand "GreenEats" on left (20px, weight 600, color #6CC070)
- Navigation links on right (Home, Cadastrar Produto)
- Height: 64px, background white, border-bottom 1px #E0E0E0

### Product Table (index.html)
- **Container**: White background card with rounded corners (8px), subtle shadow
- **Table Structure**: Full-width, striped rows (#F5F5F5 alternating)
- **Headers**: Sticky, background #F9F9F9, border-bottom 2px #6CC070
- **Columns**: ID (80px), Título (flex-1), Descrição (flex-2), Categoria (120px), Preço (120px), Ações (140px)
- **Action Buttons**: 
  - Edit: Outline style, border #6CC070, color #6CC070, icon + text
  - Delete: Outline style, border #E53E3E, color #E53E3E, icon + text
  - Both: 32px height, px-3, rounded 4px, transition on hover

### Product Form (cadastro.html)
- **Container**: Centered card, max-width 600px, white background, rounded 8px, shadow, p-8
- **Form Fields**:
  - Labels: Above inputs, mb-2
  - Inputs: Full-width, height 44px, px-4, border 1px #E0E0E0, rounded 6px, focus border #6CC070
  - Textarea (descrição): height 120px, resize vertical
  - Select (categoria): Styled consistently with inputs
- **Validation Errors**: Red text (#E53E3E), 13px, mt-2, with bullet points
- **Error Container**: Light red background (#FEE), border-left 3px #E53E3E, p-4, rounded 4px, mb-6
- **Submit Button**: 
  - Full-width, background #6CC070, white text, height 44px, rounded 6px
  - Hover: darken to #5AB065, smooth transition 200ms
  - Disabled state: opacity 0.6, cursor not-allowed

### Buttons Global Standards
- **Primary**: Background #6CC070, white text, hover darken 10%
- **Secondary/Outline**: Border 1.5px, transparent background, hover light background tint
- **Border Radius**: 6px for large buttons, 4px for small/icon buttons
- **Transitions**: All 200ms ease
- **Shadow on Hover**: Subtle lift effect (0 2px 8px rgba(0,0,0,0.1))

### Loading & Empty States
- **Loading Spinner**: Centered, #6CC070, 40px diameter
- **Empty State**: Centered text with icon, "Nenhum produto cadastrado", gray text, CTA button below

### Micro-interactions
- **Hover Effects**: Scale 1.02 for cards, color shifts for buttons
- **Row Hover**: Background #F9F9F9 on table rows
- **Input Focus**: Border color change + subtle glow (box-shadow 0 0 0 3px rgba(108,192,112,0.1))
- **Delete Confirmation**: Simple browser confirm() dialog (keep it minimal)

## Responsive Behavior
- **Desktop (>768px)**: Full table layout, multi-column form if beneficial
- **Mobile (<768px)**: 
  - Stack table as cards (each product = one card)
  - Full-width form fields
  - Navigation converts to hamburger menu
  - Reduce padding: p-4 instead of p-8

## Accessibility
- Proper label-input associations with `for` attributes
- ARIA labels for icon-only buttons
- Sufficient color contrast (WCAG AA)
- Keyboard navigation support for all interactive elements
- Focus visible states with outline

## Images
**No images required** - This is a data-driven management interface where clarity and functionality take precedence over visual imagery. The clean, minimalist design with the light green accent color provides sufficient visual identity for the GreenEats brand.