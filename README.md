# Next.js Courier Integration Example

This repository demonstrates a complete integration of Courier's notification features in a Next.js application, including:
- Real-time Inbox notifications using WebSocket connections
- Toast notifications for immediate feedback
- User preference management
- Server-side notification sending

## Features

- **Real-time Inbox**: Displays notifications in a dropdown inbox with real-time updates via WebSocket
- **Toast Notifications**: Shows immediate notifications using toast messages
- **User Preferences**: Allows users to manage their notification preferences
- **Server-side Integration**: Includes examples of sending notifications from the server
- **Authentication**: Uses JWT tokens for secure WebSocket connections and API access

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [Courier React Components](https://github.com/trycourier/courier-react):
  - [@trycourier/react-provider](https://github.com/trycourier/courier-react/tree/main/packages/react-provider) - Core provider for Courier integration
  - [@trycourier/react-inbox](https://github.com/trycourier/courier-react/tree/main/packages/react-inbox) - Inbox component
  - [@trycourier/react-preferences](https://github.com/trycourier/courier-react/tree/main/packages/react-preferences) - Preferences management
  - [@trycourier/react-toast](https://github.com/trycourier/courier-react/tree/main/packages/react-toast) - Toast notifications
- [@trycourier/courier](https://github.com/trycourier/courier-node) - Server-side Courier integration

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── courier/      # Courier API endpoints
│   │   ├── profile/      # User profile endpoints
│   │   └── token/        # JWT token generation
│   ├── preferences/      # Preferences page
│   ├── profile/         # Profile page
│   └── send/            # Send notifications page
├── components/           # React components
│   ├── Courier/         # Courier-specific components
│   │   ├── Inbox.tsx    # Inbox component
│   │   ├── Preferences.tsx # Preferences component
│   │   └── Toast.tsx    # Toast component
│   └── CourierProviderWrapper.tsx # Courier provider setup
└── theme.tsx            # Theme configuration
```

## Setup

1. Clone the repository:
```bash
git clone https://github.com/trycourier/next-js-inbox-toast-preferences.git
cd next-js-inbox-toast-preferences
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
# Server-side only: https://app.courier.com/settings/api-keys
COURIER_API_KEY=your_api_key
# The demo user this sample acts for (stands in for your logged-in user)
COURIER_USER_ID=user@example.com
# Optional
NEXT_PUBLIC_COURIER_CLIENT_KEY=
NEXT_PUBLIC_COURIER_TENANT_ID=
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

## WebSocket Configuration

The application uses WebSocket connections for real-time notifications. The setup includes:

1. **Token Generation**: The `/api/token` endpoint generates JWT tokens with the following scopes:
   - `user_id:{userId}` - User identification
   - `inbox:read:messages` - Permission to read inbox messages
   - `inbox:write:events` - Permission to mark messages as read
   - `realtime:connect` - Permission to establish WebSocket connections

   The response is `{ userId, token }`, so the client doesn't need to decode the JWT.

2. **Token Expiration**: Tokens are set to expire after 24 hours for better user experience

3. **WebSocket Connection**: The CourierProvider automatically establishes a WebSocket connection to `wss://realtime.courier.com/` using the generated token

## Security Considerations

- Every API route acts for the user returned by `getSessionUserId()` in `src/lib/server.ts`. This sample has no login, so that is the `COURIER_USER_ID` demo user. Replace it with your own session lookup before deploying.
- Routes never take a user id from the request. Otherwise any caller could read another user's profile (email, phone) or put messages in their inbox.
- `/api/token` sends no CORS headers, so only your own pages can fetch a token. Tokens are scoped to one user's inbox and expire after 24 hours.
- `COURIER_API_KEY` stays on the server. Never expose it with a `NEXT_PUBLIC_` prefix.

## Development Notes

- The application uses React Context and client-side components with `'use client'` directive
- WebSocket connections are managed automatically by the CourierProvider
- Server-side rendering is used for profile information and notification sending
- The application includes examples of both real-time and server-sent notifications

## Troubleshooting

If you encounter WebSocket connection issues:
1. Verify your Courier credentials in `.env.local`
2. Check the browser console for token-related errors
3. Ensure your Courier account has the necessary permissions
4. Verify that the token includes all required scopes
5. Check network connectivity to `realtime.courier.com`

## Contributing

Feel free to submit issues and enhancement requests!
