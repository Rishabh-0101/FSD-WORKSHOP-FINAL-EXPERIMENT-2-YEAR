const express = require('express');
const { graphqlHTTP } = require('express-graphql');

const app = express();
app.use('/graphql', graphqlHTTP({ schema: require('./schema'), rootValue: require('./resolvers'), graphiql: true }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`GraphiQL: http://localhost:${PORT}/graphql`));
