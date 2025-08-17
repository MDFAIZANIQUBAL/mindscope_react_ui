export const questions = {
  react: {
    easy: [
      {
        id: 1,
        question: "What is JSX?",
        options: [ "JavaScript XML", "Java XML", "JSON", "React Syntax" ],
        correctAnswer: "JavaScript XML",
      },
      {
        id: 2,
        question: "React is a _____?",
        options: [ "Library", "Framework", "Language", "Plugin" ],
        correctAnswer: "Library",
      },
    ],
    medium: [
      {
        id: 3,
        question: "Which hook is used to manage state in functional components?",
        options: [ "useContext", "useReducer", "useState", "useEffect" ],
        correctAnswer: "useState",
      },
      {
        id: 4,
        question: "What is the default port for React development server?",
        options: [ "3000", "8080", "5000", "4200" ],
        correctAnswer: "3000",
      },
    ],
    tough: [
      {
        id: 5,
        question: "How does React identify which items have changed, are added, or removed?",
        options: [ "By comparing DOM", "Using keys", "Indexing", "Component name" ],
        correctAnswer: "Using keys",
      },
      {
        id: 6,
        question: "Which lifecycle method is replaced by useEffect in functional components?",
        options: [
          "componentDidMount",
          "componentWillUnmount",
          "componentDidUpdate",
          "All of the above",
        ],
        correctAnswer: "All of the above",
      },
    ],
  },

  node: {
    easy: [
      {
        id: 7,
        question: "Node.js is built on which JavaScript engine?",
        options: [ "SpiderMonkey", "Chakra", "V8", "Nashorn" ],
        correctAnswer: "V8",
      },
      {
        id: 8,
        question: "Which method is used to create a server in Node.js?",
        options: [ "createApp", "http.listen", "http.createServer", "startServer" ],
        correctAnswer: "http.createServer",
      },
    ],
    medium: [
      {
        id: 9,
        question: "Which module is used to work with file system in Node.js?",
        options: [ "fs", "http", "path", "url" ],
        correctAnswer: "fs",
      },
      {
        id: 10,
        question: "What is npm?",
        options: [
          "Node Programming Manual",
          "Node Process Manager",
          "Node Package Manager",
          "Node Plugin Manager",
        ],
        correctAnswer: "Node Package Manager",
      },
    ],
    tough: [
      {
        id: 11,
        question: "Which of the following is true about streams in Node.js?",
        options: [
          "They are only used for files",
          "They help in handling large data",
          "They block execution",
          "They cannot be piped",
        ],
        correctAnswer: "They help in handling large data",
      },
      {
        id: 12,
        question: "Which Node.js module enables event-driven programming?",
        options: [ "stream", "fs", "events", "buffer" ],
        correctAnswer: "events",
      },
    ],
  },
};
