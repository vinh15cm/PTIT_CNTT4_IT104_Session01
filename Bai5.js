const response = {
  data: {
    id: 1,
    title: "Destructuring in JavaScript",
    author: {
      name: "Dev",
      email: "Dev@gmail.com",
    },
  },
};

function extractData({ data }) {
  const { title, author } = data;
  const { name: authorName, email: authorEmail } = author;

  console.log("title:", title);
  console.log("authorName:", authorName);
  console.log("authorEmail:", authorEmail);
}

// Gọi hàm với object response
extractData(response);
