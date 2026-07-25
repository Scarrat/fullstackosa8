const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const jwt = require('jsonwebtoken');
const User = require('./models/user');

const startServer = (port) => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  startStandaloneServer(server, {
    listen: { port },
    context: async ({ req }) => {
      const auth = req ? req.headers.authorization : null;
      console.log('Auth Header:', auth);

      if (auth && auth.startsWith('Bearer ')) {
        try {
          const decodedToken = jwt.verify(
            auth.substring(7),
            process.env.JWT_SECRET,
          );
          const currentUser = await User.findById(decodedToken.id);
          console.log(
            'Logged in user:',
            currentUser ? currentUser.username : 'User ID not found',
          );
          return { currentUser };
        } catch (error) {
          console.log('JWT verification failed:', error.message);
        }
      }
      return {};
    },
  }).then(({ url }) => {
    console.log(`Server ready at ${url}`);
  });
};

module.exports = startServer;
