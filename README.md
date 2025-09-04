
---

## ⚙️ Environment Variables

Both **client** and **server** may use a `.env` file. Below is the configuration for your development setup.

### Server `.env`

```env
NODE_ENV=development
PORT=3000

# Database
DATABASE=mongodb+srv://naitiks_db_user:W4cSIpsFmNEQQbx2@cluster0.1c59knl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
DATABASE_LOCAL=mongodb://localhost:27017/natours
DATABASE_PASSWORD=W4cSIpsFmNEQQbx2

# JWT
JWT_SECRET=Ascent_Investment_Project_Naiti
JWT_EXPIRES_IN=1d
JWT_COOKIE_EXPIRES_IN=1

# Email
EMAIL_USERNAME=shahnaitik412@gmail.com
EMAIL_PASSWORD=tpltwunjbgjhcpoj
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_FROM=shahnaitik412@gmail.com

# Backend URL
BACKEND_URL=http://localhost:3000
