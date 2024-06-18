// // pages/api/auth/[...nextauth].ts
// import NextAuth from 'next-auth';
// import Providers from 'next-auth/providers/google';

// export default NextAuth({
//     providers: [
//         Providers.Credentials({
//             name: 'Credentials',
//             credentials: {
//                 username: { label: 'Username', type: 'text' },
//                 password: { label: 'Password', type: 'password' }
//             },
//             async authorize(credentials) {
//                 // Add your own logic to verify credentials here
//                 const user = { id: 1, name: 'John Doe', email: 'john@example.com' };
//                 if (user) {
//                     return user;
//                 } else {
//                     return null;
//                 }
//             }
//         })
//     ],
//     pages: {
//         signIn: '/auth/signin',
//     },
//     session: {
//         jwt: true,
//     },
//     callbacks: {
//         async jwt(token, user) {
//             if (user) {
//                 token.id = user.id;
//             }
//             return token;
//         },
//         async session(session, token) {
//             session.user.id = token.id;
//             return session;
//         }
//     }
// });
