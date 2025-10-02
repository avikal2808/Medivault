# **App Name**: HealthSafe

## Core Features:

- User Authentication: Secure user registration and login functionality.
- Medical Record Management: Allow users to store and manage their medical records by uploading files (utilizing S3 pre-signed URLs).
- Emergency Card: Enable users to create, update, and view their emergency contact information and medical details.
- Medicine Information: Provide medicine information through search (connecting to existing API).
- API Security: Implement JWT (JSON Web Token) based authentication to ensure the security of API endpoints and user data. JWT tokens should be stored in httpOnly cookies.

## Style Guidelines:

- Primary color: HSL(210, 65%, 50%) - A vibrant blue to convey trust and security. #3399FF
- Background color: HSL(210, 20%, 95%) - A light off-white to ensure readability and reduce eye strain. #F0F8FF
- Accent color: HSL(180, 55%, 40%) - A contrasting teal to highlight important actions and elements. #34A7A7
- Font: 'Inter', sans-serif, for a modern, neutral, and readable user experience.
- Use a set of clear and consistent icons from a library like Material Design Icons to represent different functionalities and medical categories.
- Implement a clean and intuitive layout using Material UI (MUI) or Tailwind CSS, focusing on ease of navigation and data presentation.