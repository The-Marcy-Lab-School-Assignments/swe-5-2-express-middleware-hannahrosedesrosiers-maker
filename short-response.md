# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1: Express vs `node:http`

Express is described as a framework that "wraps" `node:http`. What does that mean? Compare how you would handle a `GET /api/users` request in `node:http` versus in Express. What does Express do for you automatically that you had to write manually with `node:http`?

**Your answer here**:
Express "wraps" `node:http` because it uses Node's built-in HTTP server features but gives us a simpler framework for routing requests and sending responses. In `node:http`, I would check `req.method === 'GET'` and `req.url === '/api/users'` myself, set headers manually, and call `res.end()` with JSON. In Express, I can write `app.get('/api/users', controllerFunction)` and Express matches the method and path for me. Express also gives helpful tools like `req.params`, `req.query`, `res.json()`, middleware, and cleaner route organization.

---

## Question 2: Endpoints, Controllers, and Middleware

What are **controllers** and **middleware** in Express? What are each responsible for and how do they work together to handle incoming requests?

**Your answer here**:
Controllers are the functions that handle a specific endpoint and usually send the final response. For example, a controller for `GET /api/quotes` can read the request, get the correct data, and respond with `res.json()`. Middleware functions run during the request-response cycle before or between controllers, and they can log information, serve static files, check data, or stop a request with an error response. When middleware is finished, it calls `next()` so Express can continue to the next matching middleware or controller.

---

## Question 3: Query Strings and Route Parameters

How are **query strings** and **route parameters** similar? How are they different? In your answer, provide an example of when you would use each.

**Your answer here**:
Query strings and route parameters are similar because they both pass extra information through the URL and Express makes them available on the request object. Query strings come after a `?`, such as `/api/quotes?topic=science`, and are available in `req.query`. They are useful for filtering, sorting, or searching a collection. Route parameters are part of the path, such as `/api/quotes/5`, and are available in `req.params`; they are useful when requesting one specific resource by id.

---

## Question 4: Same-Origin Requests

For API fetch calls from a client-side application, explain the difference between fetching from endpoints with relative paths like `/api/quotes` and fetching from endpoints with a full URL like `https://dog.ceo/api/breeds/image/random`. Why do we not send a fetch using a url like `http://localhost:8080/api/quotes`?

**Your answer here**:
Fetching from a relative path like `/api/quotes` means the browser sends the request to the same origin that served the frontend, so it uses the same protocol, host, and port automatically. Fetching from a full URL like `https://dog.ceo/api/breeds/image/random` sends the request to a different origin because the frontend and API are on different servers. We do not hardcode `http://localhost:8080/api/quotes` because that only works on our local machine. In production, the same app will have a different origin, so a relative path keeps the fetch working locally and after deployment.
