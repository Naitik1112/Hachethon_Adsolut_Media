
---

## ⚙️ Environment Variables

Both **client** and **server** may use a `.env` file. Below is the configuration for your development setup.

### Server `.env`

```env
NODE_ENV=development
PORT=3000

# Database
DATABASE=
DATABASE_LOCAL=
DATABASE_PASSWORD=

# JWT
JWT_SECRET=
JWT_EXPIRES_IN=1d
JWT_COOKIE_EXPIRES_IN=1

# Email
EMAIL_USERNAME=shahnaitik412@gmail.com
EMAIL_PASSWORD=
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_FROM=

# Backend URL
BACKEND_URL=http://localhost:3000
