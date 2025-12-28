const graphql = require("graphql");
const Author = require("../models/Author");
const Book = require("../models/Book");

const {
    GraphQLObjectType,
    GraphQLString,
    GraphQLSchema,
    GraphQLInt,
    GraphQLID,
    GraphQLList,
    GraphQLNonNull
} = graphql;

const books = [
    { name: 'Name of the wind', genre: 'Fantasy', id: '1', authorId: '1' },
    { name: 'The final empire', genre: 'Sci-Fi', id: '2', authorId: '2' },
    { name: 'The long earth', genre: 'Fantasy', id: '3', authorId: '3' },
    { name: 'The Hero of Ages', genre: 'Fantasy', id: '4', authorId: '2' },
    { name: 'The Colour of Magic', genre: 'Fantasy', id: '5', authorId: '3' },
    { name: 'The Light Fantastic', genre: 'Fantasy', id: '6', authorId: '2' }
];

const authors = [
    { name: 'Patrick Rothfuss', age: 44, id: '1' },
    { name: 'Brandon Sanderson', age: 42, id: '2' },
    { name: 'Terry Pratchett', age: 66, id: '3' }
];

const bookType = new GraphQLObjectType({
    name: 'Book',
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        genre: { type: GraphQLString },
        authorId: {
            type: authorType,
            resolve: (parent, args) => {
                // console.log(parent);
                // return _.find(authors, { id: parent.authorId });
                return Author.findById(parent.authorId)
            }
        }
    })
});

const authorType = new GraphQLObjectType({
    name: "Author",
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        age: { type: GraphQLInt },
        books: {
            type: new GraphQLList(bookType),
            resolve: (parent, args) => {
                // console.log(parent);
                // return _.filter(books, { authorId: parent.id })
                return Book.find({
                    authorId: parent.id
                })
            }
        }
    })
})

const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        book: {
            type: bookType,
            args: { id: { type: GraphQLID } },
            resolve: (parent, args) => {
                // TODO: code to get data from db or other sources
                // return _.find(books, { id: args.id });
                return Book.findById(args.id);
            }
        },
        authors: {
            type: authorType,
            args: { id: { type: GraphQLID } },
            resolve: (parent, args) => {
                // return _.find(authors, { id: args.id });
                return Author.findById(args.id);
            }
        },
        books: {
            type: new GraphQLList(bookType),
            resolve: (parent, args) => {
                return Book.find({});
            }
        },
        authors: {
            type: new GraphQLList(authorType),
            resolve: (parent, args) => {
                return Author.find({});
            }
        }
    }
});

const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: {
        addAuthor: {
            type: authorType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) }
            },
            resolve: (parent, args) => {
                let author = new Author({
                    name: args.name,
                    age: args.age
                });
                console.log(author);
                return author.save();
            }
        },
        addBook: {
            type: bookType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                genre: { type: new GraphQLNonNull(GraphQLString) },
                authorId: { type: new GraphQLNonNull(GraphQLID) }
            },
            resolve: (parent, args) => {
                let book = new Book({
                    name: args.name,
                    genre: args.genre,
                    authorId: args.authorId
                });
                // TODO: add logic if book already exist than no need to add
                console.log(book)
                return book.save();
            }
        }
    }
})

module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation
});