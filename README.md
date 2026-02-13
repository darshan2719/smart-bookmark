# Smart Bookmark App 🔖

A real-time bookmark manager with Google OAuth authentication.

## Features ✨

- 🔐 Google OAuth authentication (no email/password)
- 📚 Add bookmarks (URL + title)
- 🔒 Private bookmarks (user-specific)
- ⚡ Real-time updates across tabs
- 🗑️ Delete bookmarks
- 📱 Responsive design with Tailwind CSS
- 🚀 Deployed on Vercel

## Tech Stack 🛠️

### Frontend
- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Tailwind CSS
- Google OAuth

### Backend
- Supabase (Backend as a Service)
- PostgreSQL Database
- Real-time subscriptions
- Row Level Security (RLS)

## Quick Start 🚀

### Prerequisites
- Node.js 18+
- Supabase account
- Google OAuth credentials

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd smart-bookmark-app
```

### 2. Setup Supabase

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → API
4. Copy your:
   - Project URL
   - Anon Public Key

### 3. Setup Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `https://ptcittkkymzxiuipwoso.supabase.co/auth/v1/callback`
   - `http://localhost:3000/auth/callback`
6. Copy Client ID and Client Secret

### 4. Configure Supabase Auth

1. In Supabase dashboard → Authentication → Providers
2. Enable Google provider
3. Paste Client ID and Client Secret
4. Save

### 5. Create Database Table

Run this SQL in Supabase SQL Editor:

```sql
-- Create bookmarks table
CREATE TABLE bookmarks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only see their own bookmarks
CREATE POLICY "Users can view their own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: Users can insert their own bookmarks
CREATE POLICY "Users can insert their own bookmarks"
  ON bookmarks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can delete their own bookmarks
CREATE POLICY "Users can delete their own bookmarks"
  ON bookmarks FOR DELETE
  USING (auth.uid() = user_id);

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;
```

### 6. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 7. Install Dependencies

```bash
npm install
```

### 8. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment 🚀

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

### Update Supabase Redirect URLs

After deployment, add your Vercel URL to Supabase:
1. Supabase → Authentication → URL Configuration
2. Add Site URL: `https://your-app.vercel.app`
3. Add Redirect URLs: `https://your-app.vercel.app/auth/callback`

## Project Structure 📁

```
smart-bookmark-app/
├── app/
│   ├── auth/
│   │   └── callback/
│   │       └── route.js        # Auth callback handler
│   ├── layout.js               # Root layout
│   ├── page.js                 # Home page (bookmarks)
│   └── globals.css             # Global styles
├── components/
│   ├── BookmarkForm.js         # Add bookmark form
│   ├── BookmarkList.js         # Display bookmarks
│   ├── LoginButton.js          # Google login button
│   └── Navbar.js               # Navigation bar
├── lib/
│   └── supabase.js             # Supabase client
├── public/
├── .env.local                  # Environment variables
├── next.config.js              # Next.js config
├── package.json
├── tailwind.config.js          # Tailwind config
└── README.md
```

## Features Explanation 📝

### 1. Google OAuth Authentication
- One-click login with Google
- No email/password required
- Secure authentication via Supabase

### 2. Private Bookmarks
- Each user can only see their own bookmarks
- Enforced by Row Level Security (RLS)
- Database-level security

### 3. Real-time Updates
- Open app in multiple tabs
- Add bookmark in one tab → instantly appears in others
- Uses Supabase Realtime subscriptions

### 4. Add/Delete Bookmarks
- Simple form to add URL + title
- Delete button on each bookmark
- Instant UI updates

## Database Schema 📊

```sql
Table: bookmarks
├── id (UUID, Primary Key)
├── user_id (UUID, Foreign Key to auth.users)
├── url (TEXT)
├── title (TEXT)
└── created_at (TIMESTAMP)

Indexes:
- Primary key on id
- Foreign key on user_id
- RLS policies enabled
```

## Security 🔒

### Row Level Security (RLS)
All bookmarks are protected by RLS policies:
- Users can only SELECT their own bookmarks
- Users can only INSERT bookmarks with their user_id
- Users can only DELETE their own bookmarks

### Authentication
- OAuth 2.0 with Google
- JWT tokens managed by Supabase
- Secure session handling

## Testing ✅

### Test Real-time Updates
1. Open app in two browser tabs
2. Login with same account
3. Add bookmark in tab 1
4. See it appear instantly in tab 2
5. Delete from tab 2
6. See it disappear in tab 1

### Test Privacy
1. Login with Account A
2. Add bookmarks
3. Logout
4. Login with Account B
5. Verify Account B cannot see Account A's bookmarks

## Troubleshooting 🔧

### Issue: "Invalid login credentials"
- Check Supabase URL and Anon Key
- Verify Google OAuth is enabled in Supabase
- Check redirect URLs match

### Issue: "Bookmarks not appearing"
- Check RLS policies are created
- Verify user is authenticated
- Check browser console for errors

### Issue: "Real-time not working"
- Verify Realtime is enabled on table
- Check Supabase Realtime quota
- Ensure proper subscription cleanup

### Issue: "Cannot add bookmark"
- Check user_id is being set correctly
- Verify RLS INSERT policy exists
- Check network tab for API errors

## Environment Variables 🔑

Required variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional (for local development)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## API Endpoints 🌐

This app uses Supabase client-side SDK. No custom API routes needed except:

- `/auth/callback` - Handles OAuth callback

All other operations (CRUD) go through Supabase client.

## Performance Optimization ⚡

- Server-side rendering with Next.js App Router
- Optimistic UI updates
- Efficient Realtime subscriptions
- Proper cleanup on unmount

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License 📄

MIT License

## Support 💬

For issues or questions:
1. Check this README
2. Check Supabase documentation
3. Check Next.js documentation
4. Open an issue on GitHub

## Contributing 🤝

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Acknowledgments 🙏

- [Supabase](https://supabase.com) - Backend as a Service
- [Next.js](https://nextjs.org) - React Framework
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Vercel](https://vercel.com) - Deployment

---

**Built with ❤️ using Next.js and Supabase**
