import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors";
import "dotenv/config";
import axios from 'axios';  // if "type": "module" in package.json

async function startServer() {
    const app = express();

    const server = new ApolloServer({
        typeDefs: `
      type Todo {
        id: ID!
        title: String!
        completed: Boolean!
      }
      type OnlineTodo {
        id: ID!
        title: String!
        completed: Boolean!
      }
        type User {
        id : ID!
        name:String!
        username:String!
        email:String!
        phone:String!
        website:String!
        }
      type Report {
        id: ID!
        answers: String!
        username: String!
        score: Int!
        date: String!
    }
      type Query {
        getTodos: [Todo]
        getReports: [Report]
        getOnlineTodos: [OnlineTodo]
        getUsers: [User]
      }
    `,
        resolvers: {
            Query: {
                // getTodos: () => [
                //     { id: "1", title: "Learn GraphQL", completed: false },
                //     { id: "2", title: "Build a GraphQL API", completed: true }
                // ],
                getOnlineTodos: async () => 
                    (await axios.get('https://jsonplaceholder.typicode.com/todos')).data,
                    getUsers : async () => 
                    (await axios.get('https://jsonplaceholder.typicode.com/users')).data
                ,
                
                // getReports: () => [
                //     { id: "1", answers: "A,B,C", username: "user1", score: 85, date: "2024-01-01" },
                //     { id: "2", answers: "A,C,D", username: "user2", score: 90, date: "2024-01-02" }
                // ],
                // getUsers : async () => 
                //     (await axios.get('https://jsonplaceholder.typicode.com/users')).data
            }
        }
    });

    await server.start();

    app.use(
        "/graphql",
        cors(),
        express.json(),
        expressMiddleware(server, {
            context: async ({ req, res }) => ({ req, res })
        })
    );

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();
