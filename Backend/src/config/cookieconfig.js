export const cookieOptions = {
    httpOnly: true,              // Prevents client-side access to the cookie
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    sameSite: 'strict',         // Protects against CSRF
    maxAge: 30 * 60  *1000//30min 
};