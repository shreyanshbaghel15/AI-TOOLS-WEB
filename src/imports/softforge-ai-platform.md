Create a full-stack, highly engaging, modern 3D-style web application called 
"SoftForge AI – Intelligent Software Discovery Platform".

The website must feel futuristic, premium, and interactive — not basic.

------------------------------------
1. DESIGN & EXPERIENCE (VERY IMPORTANT)
------------------------------------

- Use a 3D-inspired UI design.
- Include:
  - Glassmorphism effects
  - Soft neon glow accents
  - Gradient dark theme (deep purple / blue / black)
  - Smooth animations and transitions
  - Floating 3D cards
  - Hover tilt effects
  - Animated background (particles or subtle moving gradient)
- Use smooth page transitions.
- Add micro-interactions on buttons.
- Responsive and mobile friendly.
- Add loading animations and skeleton loaders.

------------------------------------
2. AUTHENTICATION SYSTEM
------------------------------------

Sign Up Page:
- Fields:
  - Name
  - Username (unique)
  - Password
- No email required.
- 3D styled input fields with glow focus effect.
- Username uniqueness validation.
- Hash passwords securely.
- Show animated success/error notifications.

Login Page:
- Username
- Password
- On successful login:
  - Generate JWT/session
  - Redirect to animated Dashboard.
- Add subtle entry animation when page loads.

------------------------------------
3. 3D DASHBOARD EXPERIENCE
------------------------------------

After login, show:

- Personalized greeting:
  "Welcome back, [Name]"
- Animated 3D cards for main actions:

Card 1:
- Title: "Discover New Software"
- Description: Submit a query describing the software you need.
- On click → Open query page with animated modal or page transition.

Card 2:
- Title: "Explore Available Software"
- Description: Browse existing software tools.
- On click → Show animated grid of 3D cards.

------------------------------------
4. SOFTWARE QUERY PAGE
------------------------------------

- Large futuristic textarea with glowing border.
- Placeholder text: "Describe the software you want to build..."
- Submit button with ripple animation.
- Save query in database linked to user.
- Show previous submitted queries in a collapsible animated panel.

------------------------------------
5. AVAILABLE SOFTWARE PAGE
------------------------------------

Display software as floating 3D cards:

Each card contains:
- Software Name
- Description
- Category
- Animated icon
- "Use Software" glowing button

On hover:
- Card tilts slightly (3D effect)
- Glow increases
- Smooth shadow animation

Clicking opens:
- Detailed software page with animated transition.

------------------------------------
6. PROFILE PAGE (Interactive)
------------------------------------

Show:
- Name
- Username
- Account creation date
- Total queries submitted

Allow:
- Update name
- Change password (with old password verification)

Include:
- Animated success notification on update.

------------------------------------
7. SETTINGS PAGE
------------------------------------

Include:
- Change password
- Logout
- Delete account (with stylish confirmation modal)

On delete:
- Remove user and related queries.
- Show animated confirmation.

------------------------------------
8. NAVIGATION SYSTEM
------------------------------------

- Modern top navigation bar with:
  - Logo (3D styled text)
  - Dashboard
  - Explore
  - Profile
  - Settings
  - Logout
- Add smooth hover animations.

------------------------------------
9. SECURITY & ARCHITECTURE
------------------------------------

- Use JWT or secure session authentication.
- Protect private routes.
- Password hashing (bcrypt).
- Input validation.
- Clean separation of frontend and backend.
- Scalable folder structure.

------------------------------------
10. DATABASE STRUCTURE
------------------------------------

Create collections/tables:
- Users
- Software
- Queries

Link Queries to Users using user ID.

------------------------------------
11. EXTRA PREMIUM FEATURES
------------------------------------

- Add subtle sound feedback (optional toggle in settings).
- Add theme switch (Dark / Neon mode).
- Add animated empty state illustrations.
- Use reusable UI components.
- Keep code clean and production-ready.